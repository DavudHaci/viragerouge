#!/usr/bin/env node
// Operator destination audit. Ordinary GET requests with an honest user agent; no bot impersonation,
// no bypass of security challenges or geographic restrictions.
//
// Usage: node scripts/check-operator-links.mjs [--html-dir=out] [--skip-html]
// Writes audit/operator-link-audit.json and the automated section of OPERATOR_LINK_AUDIT.md.

import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import tls from "node:tls";
import { fileURLToPath } from "node:url";
import {
  REFERENCE_DOMAINS,
  hostMatchesDomain,
  operatorUrlsToAudit,
  resolveAuditStatus,
  resolveOperatorHref,
  withoutUtm,
} from "../src/lib/rules.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = new Map(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);
const HTML_DIR = path.resolve(ROOT, args.get("html-dir") || "out");
const SKIP_HTML = args.has("skip-html");

const USER_AGENT =
  "Mozilla/5.0 (compatible; OperatorLinkAudit/1.0; editorial destination check; Node.js)";
const TIMEOUT_MS = 20_000;
const MAX_REDIRECTS = 10;
const MAX_BODY_BYTES = 3_000_000;

const FAIL_FLAGS = new Set([
  "HTTP_403",
  "HTTP_404",
  "HTTP_429",
  "HTTP_4XX",
  "HTTP_5XX",
  "DNS_FAILURE",
  "TLS_INVALID",
  "REDIRECT_LOOP",
  "TOO_MANY_REDIRECTS",
  "EMPTY_CONTENT",
  "UNEXPECTED_CONTENT_TYPE",
  "UNEXPECTED_FINAL_DOMAIN",
  "INSECURE_FINAL_URL",
  "SECURITY_CHALLENGE",
  "GEO_RESTRICTION",
  "PARKING_PAGE",
  "TIMEOUT",
  "NETWORK_ERROR",
  "UNDECLARED_EXTERNAL_LINK",
  "HREF_MISMATCH",
]);

const PATTERNS = {
  SECURITY_CHALLENGE: [
    /just a moment\.\.\./i,
    /cf-chl|challenge-platform|cf_chl_opt/i,
    /attention required!? \| cloudflare/i,
    /captcha/i,
    /request unsuccessful\. incapsula/i,
    /_incapsula_resource/i,
    /pardon our interruption/i,
    /px-captcha|perimeterx/i,
    /datadome/i,
    /access denied/i,
    /enable javascript and cookies to continue/i,
  ],
  GEO_RESTRICTION: [
    /not available in your (country|region|location)/i,
    /pas disponible dans votre (pays|région)/i,
    /n'est pas accessible depuis votre (pays|région)/i,
    /restricted (in|from) your (country|region|jurisdiction)/i,
    /accès (restreint|refusé) depuis votre (pays|localisation)/i,
    /geo-?block/i,
  ],
  PARKING_PAGE: [
    /this domain (is|may be) for sale/i,
    /buy this domain/i,
    /domain parking/i,
    /parked (free|domain)/i,
    /sedoparking|parkingcrew|bodis\.com/i,
    /ce (nom de )?domaine est à vendre/i,
  ],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function readJson(rel) {
  return JSON.parse(await readFile(path.join(ROOT, rel), "utf8"));
}

async function detectCountry() {
  try {
    const res = await fetch("https://ipinfo.io/country", {
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(6000),
    });
    const text = (await res.text()).trim();
    return /^[A-Z]{2}$/.test(text) ? text : "UNKNOWN";
  } catch {
    return "UNKNOWN";
  }
}

function classifyError(err) {
  const code = err?.cause?.code || err?.code || "";
  const name = err?.name || "";
  if (name === "TimeoutError" || name === "AbortError") return { flag: "TIMEOUT", detail: `Délai dépassé (${TIMEOUT_MS} ms)` };
  if (["ENOTFOUND", "EAI_AGAIN", "ENODATA"].includes(code)) return { flag: "DNS_FAILURE", detail: code };
  if (
    /CERT|SELF_SIGNED|UNABLE_TO_VERIFY|ERR_TLS|DEPTH_ZERO|ALTNAME/.test(code) ||
    /certificate/i.test(String(err?.cause?.message || ""))
  ) {
    return { flag: "TLS_INVALID", detail: code || err?.cause?.message };
  }
  return { flag: "NETWORK_ERROR", detail: `${code || name}: ${err?.cause?.message || err?.message}` };
}

function inspectTls(hostname) {
  return new Promise((resolve) => {
    const socket = tls.connect({ host: hostname, port: 443, servername: hostname, timeout: 10_000 }, () => {
      const cert = socket.getPeerCertificate();
      resolve({
        hostname,
        authorized: socket.authorized,
        authorizationError: socket.authorizationError ? String(socket.authorizationError) : null,
        protocol: socket.getProtocol(),
        subject: cert?.subject?.CN ?? null,
        issuer: cert?.issuer?.O ?? cert?.issuer?.CN ?? null,
        validFrom: cert?.valid_from ?? null,
        validTo: cert?.valid_to ?? null,
      });
      socket.end();
    });
    socket.on("error", (e) => resolve({ hostname, authorized: false, authorizationError: e.code || e.message }));
    socket.on("timeout", () => {
      socket.destroy();
      resolve({ hostname, authorized: false, authorizationError: "TIMEOUT" });
    });
  });
}

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function readBody(res) {
  const reader = res.body?.getReader();
  if (!reader) return "";
  const chunks = [];
  let size = 0;
  while (size < MAX_BODY_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  reader.cancel().catch(() => {});
  return Buffer.concat(chunks).toString("utf8");
}

async function checkUrl(url, expectedDomain) {
  const result = {
    url,
    requestDate: new Date().toISOString(),
    httpStatus: null,
    redirectChain: [],
    finalUrl: null,
    finalHostname: null,
    tls: [],
    contentType: null,
    contentLength: 0,
    pageTitle: null,
    visibleTextLength: 0,
    responseAvailable: false,
    error: null,
    expectedDomain,
    flags: [],
  };

  let current = url;
  const seen = new Set();
  let res;
  try {
    for (let hop = 0; ; hop++) {
      if (seen.has(current)) {
        result.flags.push("REDIRECT_LOOP");
        break;
      }
      if (hop > MAX_REDIRECTS) {
        result.flags.push("TOO_MANY_REDIRECTS");
        break;
      }
      seen.add(current);
      res = await fetch(current, {
        method: "GET",
        redirect: "manual",
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "fr-FR,fr;q=0.9",
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const location = res.headers.get("location");
      result.redirectChain.push({ url: current, status: res.status, location: location ?? null });
      if (res.status >= 300 && res.status < 400 && location) {
        await res.body?.cancel().catch(() => {});
        current = new URL(location, current).toString();
        continue;
      }
      break;
    }
  } catch (err) {
    const { flag, detail } = classifyError(err);
    result.flags.push(flag);
    result.error = detail;
  }

  result.finalUrl = current;
  result.finalHostname = new URL(current).hostname;

  const hosts = [...new Set([new URL(url).hostname, result.finalHostname])];
  for (const h of hosts) {
    if (new URL(url).protocol === "https:" || h === result.finalHostname) result.tls.push(await inspectTls(h));
  }
  if (result.tls.some((t) => !t.authorized) && !result.flags.includes("TLS_INVALID")) {
    const bad = result.tls.find((t) => !t.authorized);
    if (bad && /CERT|SELF_SIGNED|UNABLE_TO_VERIFY|ALTNAME|EXPIRED/i.test(bad.authorizationError || "")) {
      result.flags.push("TLS_INVALID");
    }
  }
  if (new URL(current).protocol !== "https:") result.flags.push("INSECURE_FINAL_URL");
  if (!hostMatchesDomain(result.finalHostname, expectedDomain)) result.flags.push("UNEXPECTED_FINAL_DOMAIN");

  if (res && !result.flags.includes("REDIRECT_LOOP") && !result.flags.includes("TOO_MANY_REDIRECTS")) {
    result.httpStatus = res.status;
    result.contentType = res.headers.get("content-type");
    const body = await readBody(res);
    result.contentLength = Buffer.byteLength(body);
    result.responseAvailable = res.ok && result.contentLength > 0;
    result.pageTitle = (body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim().slice(0, 160) || null;
    const text = visibleText(body);
    result.visibleTextLength = text.length;

    if (res.status === 403) result.flags.push("HTTP_403");
    else if (res.status === 404) result.flags.push("HTTP_404");
    else if (res.status === 429) result.flags.push("HTTP_429");
    else if (res.status >= 500) result.flags.push("HTTP_5XX");
    else if (res.status >= 400) result.flags.push("HTTP_4XX");

    // An error response is already flagged by its status; its body says nothing about the page.
    if (!res.ok) {
      // no content checks
    } else if (result.contentLength === 0) result.flags.push("EMPTY_CONTENT");
    else if (result.contentType && !/html/i.test(result.contentType) && !(/\.pdf$/i.test(new URL(result.finalUrl || result.url).pathname) && /pdf/i.test(result.contentType))) result.flags.push("UNEXPECTED_CONTENT_TYPE");

    const haystack = `${result.pageTitle || ""} ${text.slice(0, 20_000)} ${body.slice(0, 20_000)}`;
    for (const [flag, regexes] of Object.entries(PATTERNS)) {
      if (regexes.some((r) => r.test(haystack))) result.flags.push(flag);
    }
    if (res.ok && result.contentLength > 0 && result.visibleTextLength < 200) result.flags.push("JS_RENDERED_CONTENT");
  }
  return result;
}

function automatedStatus(flags) {
  if (flags.some((f) => FAIL_FLAGS.has(f))) return "FAIL";
  if (flags.length > 0) return "MANUAL REVIEW REQUIRED";
  return "PASS";
}

async function listHtmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listHtmlFiles(p)));
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}

async function scanHtml(operators, siteConfig) {
  const found = new Map();
  const structuralIssues = [];
  if (SKIP_HTML) return { found, structuralIssues, scanned: 0 };
  if (!existsSync(HTML_DIR)) {
    structuralIssues.push(`Répertoire HTML introuvable (${path.relative(ROOT, HTML_DIR)}) : exécutez npm run build avant l'audit.`);
    return { found, structuralIssues, scanned: 0 };
  }
  const files = await listHtmlFiles(HTML_DIR);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    const page = "/" + path.relative(HTML_DIR, file).replace(/index\.html$/, "").replace(/\\/g, "/");
    for (const m of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"[^>]*>/gi)) {
      const href = m[1].replace(/&amp;/g, "&");
      if (/^\/go\//i.test(href)) structuralIssues.push(`${page} : lien de redirection interne ${href}`);
      if (!/^https?:\/\//i.test(href)) continue;
      const rel = (m[0].match(/\brel="([^"]*)"/i)?.[1] || "").trim();
      const entry = found.get(href) || { url: href, pages: new Set(), rels: new Set() };
      entry.pages.add(page);
      entry.rels.add(rel);
      found.set(href, entry);
    }
    if (/window\.location\s*=|location\.(href|replace|assign)\s*[=(]/.test(html.replace(/<script[^>]*src=[^>]*><\/script>/g, ""))) {
      structuralIssues.push(`${page} : redirection JavaScript détectée dans le HTML`);
    }
    if (/atob\(|data-href=|data-url=/i.test(html)) structuralIssues.push(`${page} : destination potentiellement masquée`);
  }

  const published = operators.filter((o) => o.published);
  for (const op of published) {
    const expected = resolveOperatorHref(op, siteConfig);
    if (![...found.keys()].includes(expected)) {
      structuralIssues.push(`${op.slug} : le lien documenté ${expected} n'apparaît dans aucune page HTML`);
    }
  }
  return { found, structuralIssues, scanned: files.length };
}

function mdEscape(s) {
  return String(s ?? "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function renderMarkdown(report) {
  const lines = [];
  lines.push(`Généré le ${report.generatedAt} par \`scripts/check-operator-links.mjs\`.`);
  lines.push("");
  lines.push(`- Pays de la connexion de test (détecté) : **${report.testCountry}**`);
  lines.push(`- User-Agent : \`${report.userAgent}\``);
  lines.push(`- Pages HTML analysées : ${report.htmlPagesScanned}`);
  lines.push(`- Méthode : requêtes GET ordinaires, redirections suivies une à une, délai ${TIMEOUT_MS / 1000} s.`);
  lines.push("");
  if (report.structuralIssues.length) {
    lines.push("**Problèmes structurels :**");
    for (const i of report.structuralIssues) lines.push(`- FAIL — ${i}`);
  } else {
    lines.push("**Problèmes structurels :** aucun (pas de redirection interne, de navigation JavaScript ni de destination masquée détectée ; chaque lien opérateur documenté est présent dans le HTML).");
  }
  lines.push("");
  lines.push("| Statut automatisé | Statut global | Catégorie | Publié | URL testée | HTTP | URL finale | Indicateurs |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const r of report.results) {
    lines.push(
      `| ${r.automatedStatus} | ${r.status} | ${r.category} | ${r.published ? "oui" : "non"} | ${mdEscape(r.url)} | ${mdEscape(r.httpStatus)} | ${mdEscape(r.finalUrl)} | ${mdEscape(r.flags.join(", ") || "aucun")} |`,
    );
  }
  lines.push("");
  lines.push("<details><summary>Détail par URL (chaîne de redirection, TLS, contenu)</summary>");
  lines.push("");
  for (const r of report.results) {
    lines.push(`#### ${r.url}`);
    lines.push("");
    lines.push(`- Date de la requête : ${r.requestDate}`);
    lines.push(`- Domaine attendu : ${r.expectedDomain}`);
    lines.push(`- Chaîne : ${r.redirectChain.map((h) => `${h.status} ${h.url}`).join(" → ") || "aucune réponse"}`);
    lines.push(`- Hôte final : ${r.finalHostname}`);
    for (const t of r.tls) {
      lines.push(
        `- TLS ${t.hostname} : ${t.authorized ? "valide" : `INVALIDE (${t.authorizationError})`}${t.protocol ? `, ${t.protocol}` : ""}${t.issuer ? `, émetteur ${t.issuer}` : ""}${t.validTo ? `, expire ${t.validTo}` : ""}`,
      );
    }
    lines.push(`- Content-Type : ${r.contentType ?? "—"} ; taille : ${r.contentLength} octets ; texte visible : ${r.visibleTextLength} caractères`);
    lines.push(`- Titre : ${r.pageTitle ?? "—"}`);
    if (r.error) lines.push(`- Erreur : ${r.error}`);
    if (r.pages?.length) lines.push(`- Présent sur : ${r.pages.join(", ")}`);
    if (r.rels?.length) lines.push(`- Attribut rel : ${r.rels.map((x) => `"${x}"`).join(", ")}`);
    if (r.statusReason) lines.push(`- Statut global : ${r.statusReason}`);
    lines.push("");
  }
  lines.push("</details>");
  return lines.join("\n");
}

async function updateAuditDoc(markdown) {
  const file = path.join(ROOT, "OPERATOR_LINK_AUDIT.md");
  const START = "<!-- AUTOMATED:START -->";
  const END = "<!-- AUTOMATED:END -->";
  let doc = existsSync(file) ? await readFile(file, "utf8") : `# Audit des liens opérateurs\n\n${START}\n${END}\n`;
  if (!doc.includes(START) || !doc.includes(END)) doc += `\n${START}\n${END}\n`;
  const before = doc.slice(0, doc.indexOf(START) + START.length);
  const after = doc.slice(doc.indexOf(END));
  await writeFile(file, `${before}\n${markdown}\n${after}`);
}

async function main() {
  const operators = await readJson("src/data/operators.json");
  const siteConfig = await readJson("config/site.config.json");
  const manualChecks = (await readJson("config/manual-link-checks.json")).checks;
  const testCountry = await detectCountry();

  const targets = new Map();
  for (const t of operatorUrlsToAudit(operators, siteConfig)) {
    targets.set(t.url, { ...t, category: "operator", pages: [], rels: [] });
  }

  const { found, structuralIssues, scanned } = await scanHtml(operators, siteConfig);
  for (const [href, info] of found) {
    const host = new URL(href).hostname;
    const op = operators.find((o) => hostMatchesDomain(host, o.officialDomain));
    const ref = REFERENCE_DOMAINS.find((d) => hostMatchesDomain(host, d));
    const existing = targets.get(href);
    const base = existing || {
      url: href,
      operator: op?.slug ?? null,
      published: op ? op.published : true,
      expectedDomain: op?.officialDomain ?? ref ?? host,
      category: op ? "operator" : ref ? "reference" : "undeclared",
    };
    if (op && !op.published) structuralIssues.push(`Lien vers l'opérateur non publié ${op.slug} trouvé : ${href}`);
    if (op && op.published && !existing) {
      const documented = [op.officialUrl, op.campaignUrl, op.commercialUrl, op.termsUrl, ...(op.officialSources || []).map((s) => s.url)];
      if (!documented.includes(href)) structuralIssues.push(`Lien opérateur non documenté dans operators.json : ${href}`);
    }
    targets.set(href, { ...base, pages: [...info.pages], rels: [...info.rels] });
  }

  const results = [];
  for (const target of targets.values()) {
    process.stdout.write(`→ ${target.url} … `);
    const r = await checkUrl(target.url, target.expectedDomain);
    if (target.category === "undeclared") r.flags.push("UNDECLARED_EXTERNAL_LINK");
    if (target.category === "operator" && testCountry !== "FR") r.flags.push("TEST_OUTSIDE_FRANCE");
    const op = operators.find((o) => o.slug === target.operator);
    if (target.category === "operator" && op?.published && target.pages.length) {
      const sponsored = (siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS || []).some((x) => x.operatorSlug === op.slug);
      const expectedRel = sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer";
      if (target.url === resolveOperatorHref(op, siteConfig) && target.rels.some((x) => x !== expectedRel)) {
        r.flags.push("HREF_MISMATCH");
      }
    }
    const row = {
      ...r,
      category: target.category,
      operator: target.operator,
      published: target.published,
      pages: target.pages,
      rels: target.rels,
      automatedStatus: automatedStatus(r.flags),
    };
    const g = resolveAuditStatus({
      category: row.category,
      automatedStatus: row.automatedStatus,
      flags: row.flags,
      checks: [...(op?.browserChecks || []), ...manualChecks].filter(
        // A check of the UTM link also covers the same page without UTM, never the reverse.
        (c) => c.url === row.url || c.url === row.finalUrl || withoutUtm(c.url) === row.url,
      ),
      testCountry,
      expectedDomain: row.expectedDomain,
      evidenceExists: (rel) => existsSync(path.join(ROOT, rel)),
    });
    row.status = g.status;
    row.statusReason = g.reason;
    row.browserCheckFailed = g.browserCheckFailed === true;
    results.push(row);
    console.log(`${row.automatedStatus} / ${row.status} [${r.httpStatus ?? r.error}] ${r.flags.join(",")}`);
    await sleep(400);
  }

  const order = { operator: 0, undeclared: 1, reference: 2 };
  results.sort((a, b) => order[a.category] - order[b.category] || Number(b.published) - Number(a.published));

  const report = {
    generatedAt: new Date().toISOString(),
    testCountry,
    userAgent: USER_AGENT,
    htmlPagesScanned: scanned,
    structuralIssues,
    results,
  };
  await mkdir(path.join(ROOT, "audit"), { recursive: true });
  await writeFile(path.join(ROOT, "audit/operator-link-audit.json"), JSON.stringify(report, null, 2));
  await updateAuditDoc(renderMarkdown(report));

  const publishedOperatorFails = results.filter((r) => r.category === "operator" && r.published && r.status === "FAIL");
  console.log(
    `\nPays de test : ${testCountry}. ${results.length} URL testées. ` +
      `Échecs opérateurs publiés : ${publishedOperatorFails.length}. Problèmes structurels : ${structuralIssues.length}.`,
  );
  console.log("Rapport : audit/operator-link-audit.json et OPERATOR_LINK_AUDIT.md");
  if (publishedOperatorFails.length || structuralIssues.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 2;
});
