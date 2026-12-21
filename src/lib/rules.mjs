// Shared by the Next.js app and the Node scripts (scripts/*.mjs), so it stays plain ESM.

export const STATUSES = ["PASS", "FAIL", "MANUAL REVIEW REQUIRED"];

export const ALLOWED_UTM_PARAMETERS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_id",
  "utm_term",
];

export const REQUIRED_PUBLISHER_FIELDS = [
  "WEBSITE_NAME",
  "WEBSITE_DOMAIN",
  "PUBLISHER_TYPE",
  "PUBLISHER_NAME",
  "PUBLISHER_LEGAL_STATUS",
  "COUNTRY_OF_ESTABLISHMENT",
  "PUBLISHER_ADDRESS",
  "CONTACT_EMAIL",
  "EMAIL_PROVIDER",
  "PUBLICATION_DIRECTOR",
  "DATA_CONTROLLER",
  "HOSTING_PROVIDER",
  "HOSTING_ADDRESS",
  "HOSTING_DATA_LOCATION",
  "DATA_TRANSFERS_OUTSIDE_EEA",
  "SERVER_LOG_RETENTION",
  "CONTACT_DATA_RETENTION",
];

export const PUBLISHER_TYPES = ["company", "sole_trader", "individual"];

/** Legal notice fields that depend on who publishes the site (LCEN, art. 1-1). */
export function conditionalPublisherFields(siteConfig) {
  if (siteConfig.PUBLISHER_TYPE === "company") return ["PUBLISHER_REGISTRATION", "PUBLISHER_SHARE_CAPITAL"];
  if (siteConfig.PUBLISHER_TYPE === "sole_trader") return ["PUBLISHER_REGISTRATION"];
  return [];
}

/** Domains the site may link to besides the published operators. */
export const REFERENCE_DOMAINS = [
  "anj.fr",
  "joueurs-info-service.fr",
  "cnil.fr",
  "legifrance.gouv.fr",
];

export function isBlank(value) {
  return value === null || value === undefined || (typeof value === "string" && value.trim() === "");
}

export function hostMatchesDomain(hostname, domain) {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  const d = domain.toLowerCase();
  return host === d || host.endsWith(`.${d}`);
}

/**
 * Validates a commercial (affiliate / UTM) URL against the operator's registered domain.
 * Returns a list of problems; an empty list means the URL is structurally acceptable.
 */
export function validateCommercialUrl(operator) {
  const problems = [];
  if (isBlank(operator.commercialUrl)) return problems;

  let url;
  try {
    url = new URL(operator.commercialUrl);
  } catch {
    return [`${operator.slug}: commercialUrl n'est pas une URL valide`];
  }
  if (url.protocol !== "https:") problems.push(`${operator.slug}: commercialUrl doit utiliser HTTPS`);
  if (!hostMatchesDomain(url.hostname, operator.officialDomain)) {
    problems.push(
      `${operator.slug}: commercialUrl pointe vers ${url.hostname}, hors du domaine enregistré ${operator.officialDomain}`,
    );
  }
  if (url.username || url.password) problems.push(`${operator.slug}: commercialUrl contient des identifiants`);

  const rel = operator.commercialRelationship;
  if (!rel || isBlank(rel.partner) || isBlank(rel.type) || isBlank(rel.documentedBy) || isBlank(rel.startDate)) {
    problems.push(
      `${operator.slug}: commercialUrl fourni sans relation commerciale documentée (partner, type, documentedBy, startDate)`,
    );
  }
  const allowed = new Set([...ALLOWED_UTM_PARAMETERS, ...((rel && rel.allowedParameters) || [])]);
  for (const key of url.searchParams.keys()) {
    if (!allowed.has(key)) {
      problems.push(`${operator.slug}: paramètre « ${key} » non documenté dans commercialRelationship.allowedParameters`);
    }
  }
  return problems;
}

/**
 * campaignUrl = the official page plus standard UTM parameters, nothing else. UTM values only describe where a
 * visit comes from; they neither prove nor replace a commercial relationship, which is declared separately.
 */
export function validateCampaignUrl(operator) {
  if (isBlank(operator.campaignUrl)) return [];
  let url;
  try {
    url = new URL(operator.campaignUrl);
  } catch {
    return [`${operator.slug} : campaignUrl n'est pas une URL valide`];
  }
  const problems = [];
  if (withoutUtm(operator.campaignUrl) !== new URL(operator.officialUrl).toString()) {
    problems.push(`${operator.slug} : campaignUrl doit être officialUrl suivie uniquement de paramètres UTM standard`);
  }
  if (url.hash || url.username || url.password) problems.push(`${operator.slug} : campaignUrl contient un fragment ou des identifiants`);
  return problems;
}

/** The URL with its standard UTM parameters removed. */
export function withoutUtm(href) {
  const url = new URL(href);
  for (const key of ALLOWED_UTM_PARAMETERS) url.searchParams.delete(key);
  return url.toString();
}

export function usesCampaignUrl(operator, siteConfig) {
  return !isBlank(operator.campaignUrl) && resolveOperatorHref(operator, siteConfig) === operator.campaignUrl;
}

/** The operator page, label and rel="sponsored" depend on the declaration alone, with or without a tracking URL. */
export function isDeclaredCommercialRelationship(operator, siteConfig) {
  return (siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS || []).some((r) => r && r.operatorSlug === operator.slug);
}

/** A commercial URL is only used when it is valid and the relationship is declared in the site config. */
export function resolveOperatorHref(operator, siteConfig) {
  const useCommercial =
    isDeclaredCommercialRelationship(operator, siteConfig) &&
    !isBlank(operator.commercialUrl) &&
    validateCommercialUrl(operator).length === 0;
  if (useCommercial) return operator.commercialUrl;
  if (!isBlank(operator.campaignUrl) && validateCampaignUrl(operator).length === 0) return operator.campaignUrl;
  return operator.officialUrl;
}

/** config/site.config.json and src/data/operators.json must describe the same commercial relationships. */
export function relationshipProblems(operators, siteConfig) {
  const problems = [];
  const declared = siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS || [];
  for (const r of declared) {
    const op = operators.find((o) => o.slug === r?.operatorSlug);
    if (!op) {
      problems.push(`Relation commerciale déclarée pour un opérateur inconnu : ${r?.operatorSlug}`);
      continue;
    }
    if (isBlank(r.type)) {
      problems.push(`${op.slug} : relation déclarée incomplète (type requis)`);
    }
    if (r.affectsOrdering !== false) {
      problems.push(`${op.slug} : affectsOrdering doit être false, car le site affiche les opérateurs par ordre alphabétique et l'annonce`);
    }
  }
  for (const op of operators) {
    const documented = op.commercialRelationship || !isBlank(op.commercialUrl);
    if (documented && !isDeclaredCommercialRelationship(op, siteConfig)) {
      problems.push(`${op.slug} : relation ou URL commerciale présente dans operators.json mais absente de ACTUAL_COMMERCIAL_RELATIONSHIPS`);
    }
  }
  return problems;
}

/** A manual browser check made in France stays usable for this long. */
export const FRANCE_CHECK_MAX_AGE_DAYS = 30;

/**
 * Signals that only say "the script could not see the page" (bot protection, geographic block, JavaScript page,
 * test run outside France). A person opening the page in France settles them. Every other signal is a real defect
 * (wrong domain, invalid certificate, 404, parking page…) that no manual check can override.
 */
export const SETTLED_BY_FRANCE_CHECK = new Set([
  "HTTP_403",
  "HTTP_429",
  "SECURITY_CHALLENGE",
  "GEO_RESTRICTION",
  "JS_RENDERED_CONTENT",
  "TEST_OUTSIDE_FRANCE",
]);

/** PASS, from France, recent, on the expected domain, with a screenshot on disk. */
export function isValidFranceCheck(check, { expectedDomain, now = Date.now(), evidenceExists }) {
  if (!check || check.result !== "PASS" || check.testCountry !== "FR") return false;
  const ageDays = (now - new Date(check.date).getTime()) / 86_400_000;
  if (!(ageDays >= 0 && ageDays <= FRANCE_CHECK_MAX_AGE_DAYS)) return false;
  try {
    if (!hostMatchesDomain(new URL(check.finalUrl).hostname, expectedDomain)) return false;
  } catch {
    return false;
  }
  return !isBlank(check.evidence) && evidenceExists(check.evidence) === true;
}

/** Combines the automated request with the manual browser checks recorded for the same URL. */
export function resolveAuditStatus({ category, automatedStatus, flags, checks, testCountry, expectedDomain, now, evidenceExists }) {
  const latestDate = checks.map((c) => c.date).sort().at(-1);
  if (checks.some((c) => c.date === latestDate && c.result === "FAIL")) {
    return { status: "FAIL", reason: `Vérification navigateur en échec le ${latestDate}.`, browserCheckFailed: true };
  }
  if (flags.some((f) => !SETTLED_BY_FRANCE_CHECK.has(f))) {
    return { status: "FAIL", reason: "Échec du contrôle automatisé, non remplaçable par un contrôle manuel." };
  }
  if (checks.some((c) => isValidFranceCheck(c, { expectedDomain, now, evidenceExists }))) {
    return { status: "PASS", reason: "Vérification navigateur PASS depuis la France, avec capture d'écran." };
  }
  if (automatedStatus === "FAIL") {
    return { status: "FAIL", reason: "Page inaccessible au script ; vérification navigateur depuis la France requise." };
  }
  if (category === "reference" && automatedStatus === "PASS" && testCountry === "FR") return { status: "PASS", reason: null };
  return { status: "MANUAL REVIEW REQUIRED", reason: "Aucune vérification navigateur PASS récente depuis la France pour cette URL." };
}

/** Every external operator URL that can appear on the site, with and without query parameters. */
export function operatorUrlsToAudit(operators, siteConfig) {
  const entries = [];
  for (const op of operators) {
    const urls = new Set([op.officialUrl]);
    const href = resolveOperatorHref(op, siteConfig);
    urls.add(href);
    if (!isBlank(op.commercialUrl)) urls.add(op.commercialUrl);
    for (const u of [...urls]) {
      const stripped = new URL(u);
      if (stripped.search) {
        stripped.search = "";
        urls.add(stripped.toString());
      }
    }
    for (const url of urls) {
      entries.push({ operator: op.slug, published: op.published, expectedDomain: op.officialDomain, url });
    }
  }
  return entries;
}

/**
 * True when the only thing missing for an audited URL is a check made in France: the script could not see the page,
 * and nothing shows that the link is broken.
 */
export function isPendingFranceCheck(row) {
  return (
    row.status !== "PASS" &&
    row.browserCheckFailed !== true &&
    row.flags.every((f) => SETTLED_BY_FRANCE_CHECK.has(f))
  );
}

/** Work still to do that does not stop a deployment: checks from France, and an ageing link report. */
export function productionWarnings({ siteConfig, operators, audit, evidenceExists, now = Date.now() }) {
  const warnings = [];
  for (const op of operators.filter((o) => o.published)) {
    const checked = (op.browserChecks || []).some(
      (c) =>
        c.url === resolveOperatorHref(op, siteConfig) &&
        isValidFranceCheck(c, { expectedDomain: op.officialDomain, now, evidenceExists }),
    );
    if (!checked) {
      warnings.push(
        `${op.slug} : aucune vérification navigateur PASS depuis la France, avec capture d'écran, datant de moins de ${FRANCE_CHECK_MAX_AGE_DAYS} jours. À faire avant toute campagne publicitaire.`,
      );
    }
  }
  if (audit) {
    const ageDays = (now - new Date(audit.generatedAt).getTime()) / 86_400_000;
    if (ageDays > 7) warnings.push(`Rapport d'audit des liens ancien (${Math.floor(ageDays)} jours) : npm run audit:links`);
    for (const r of audit.results.filter((r) => r.published !== false && isPendingFranceCheck(r) && r.category !== "undeclared")) {
      if (r.category === "operator" || r.status === "FAIL") warnings.push(`À ouvrir depuis la France : ${r.url} (${r.flags.join(", ")})`);
    }
  }
  return warnings;
}

/** Problems that must block a production build. */
export function productionBlockers({ siteConfig, operators, audit, governmentLogoExists }) {
  const blockers = [];

  for (const key of [...REQUIRED_PUBLISHER_FIELDS, ...conditionalPublisherFields(siteConfig)]) {
    if (isBlank(siteConfig[key])) blockers.push(`Configuration éditeur manquante : ${key}`);
  }
  if (!isBlank(siteConfig.PUBLISHER_TYPE) && !PUBLISHER_TYPES.includes(siteConfig.PUBLISHER_TYPE)) {
    blockers.push(`PUBLISHER_TYPE doit être l'une des valeurs : ${PUBLISHER_TYPES.join(", ")}`);
  }
  if (typeof siteConfig.PUBLISHER_ESTABLISHED_IN_EEA !== "boolean") {
    blockers.push("PUBLISHER_ESTABLISHED_IN_EEA doit être true ou false");
  }
  if (siteConfig.USES_ANALYTICS_OR_ADS_TAGS !== false) {
    blockers.push(
      siteConfig.USES_ANALYTICS_OR_ADS_TAGS === true
        ? "USES_ANALYTICS_OR_ADS_TAGS = true : la politique de confidentialité annonce l'absence de traceur ; ajoutez le recueil du consentement et réécrivez-la avant publication"
        : "USES_ANALYTICS_OR_ADS_TAGS doit être confirmé (false si le site n'utilise ni balise Google Ads, ni GA4, ni autre mesure)",
    );
  }
  blockers.push(...relationshipProblems(operators, siteConfig));
  if (!isBlank(siteConfig.WEBSITE_DOMAIN) && !/^https:\/\/[^/]+$/.test(siteConfig.WEBSITE_DOMAIN)) {
    blockers.push("WEBSITE_DOMAIN doit être de la forme https://exemple.fr (sans barre finale)");
  }
  if (siteConfig.COMMERCIAL_RELATIONSHIPS_CONFIRMED !== true) {
    blockers.push(
      "COMMERCIAL_RELATIONSHIPS_CONFIRMED doit être true : l'éditeur confirme que ACTUAL_COMMERCIAL_RELATIONSHIPS est exact et complet",
    );
  }
  if (!governmentLogoExists) {
    blockers.push(
      "GOVERNMENT_LOGO_PATH : le fichier officiel du logo du Gouvernement requis par l'arrêté du 11 juillet 2023 est absent",
    );
  }

  const published = operators.filter((o) => o.published);
  if (published.length === 0) blockers.push("Aucun opérateur publié");

  for (const op of published) {
    if (op.anjRegisterCheck?.status !== "PASS") blockers.push(`${op.slug} : présence au registre ANJ non confirmée`);
    if (op.licenceReference?.status !== "PASS") {
      blockers.push(`${op.slug} : numéro d'agrément non confirmé (licenceReference.status = ${op.licenceReference?.status})`);
    }
    for (const p of [...validateCommercialUrl(op), ...validateCampaignUrl(op)]) blockers.push(p);
    if (!isBlank(op.logoPath) && !op.logoAuthorisation) {
      blockers.push(`${op.slug} : logoPath renseigné sans logoAuthorisation documentée`);
    }
  }

  if (!audit) {
    blockers.push("Rapport d'audit des liens absent : exécutez npm run audit:links");
  } else {
    for (const r of audit.results.filter((r) => r.category === "operator" && r.published)) {
      if (r.status !== "PASS" && !isPendingFranceCheck(r)) blockers.push(`Audit : ${r.url} → ${r.status} (${r.flags.join(", ") || "aucun indicateur"})`);
    }
    for (const r of audit.results.filter((r) => r.category === "reference" && r.status === "FAIL" && !isPendingFranceCheck(r))) {
      blockers.push(`Audit : lien de référence en échec ${r.url} (${r.flags.join(", ")})`);
    }
    for (const r of audit.results.filter((r) => r.category === "undeclared")) {
      blockers.push(`Audit : lien externe non déclaré ${r.url}`);
    }
  }
  return blockers;
}
