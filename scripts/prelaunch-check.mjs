#!/usr/bin/env node
// Blocks a production build until publisher details, operator verification and the link audit are complete.

import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isBlank, productionBlockers, productionWarnings } from "../src/lib/rules.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (rel) => JSON.parse(await readFile(path.join(ROOT, rel), "utf8"));

const siteConfig = await readJson("config/site.config.json");
const operators = await readJson("src/data/operators.json");
const auditPath = path.join(ROOT, "audit/operator-link-audit.json");
const audit = existsSync(auditPath) ? await readJson("audit/operator-link-audit.json") : null;
const logo = siteConfig.GOVERNMENT_LOGO_PATH;
const governmentLogoExists = !isBlank(logo) && existsSync(path.join(ROOT, "public", logo.replace(/^\//, "")));

const evidenceExists = (rel) => existsSync(path.join(ROOT, rel));
const blockers = productionBlockers({ siteConfig, operators, audit, governmentLogoExists });
const warnings = productionWarnings({ siteConfig, operators, audit, evidenceExists });
if (siteConfig.PUBLISHER_ESTABLISHED_IN_EEA === false && isBlank(siteConfig.EU_REPRESENTATIVE)) {
  warnings.push("EU_REPRESENTATIVE vide : un éditeur établi hors de l'EEE peut devoir désigner un représentant (RGPD, art. 27). À faire confirmer par un juriste.");
}
for (const key of ["PUBLISHER_PHONE", "HOSTING_PHONE"]) {
  if (isBlank(siteConfig[key])) warnings.push(`${key} vide : non bloquant (choix de l'éditeur), mais prévu par la LCEN pour les sites professionnels.`);
}
for (const op of operators.filter((o) => !o.published)) {
  warnings.push(`${op.slug} non publié : ${op.unpublishedReason ?? "aucune raison renseignée"}`);
}

for (const w of warnings) console.log(`AVERTISSEMENT  ${w}`);
if (blockers.length) {
  console.error(`\nPublication en production bloquée (${blockers.length} point(s)) :`);
  for (const b of blockers) console.error(`  ✗ ${b}`);
  console.error("\nVoir README.md. La version de prévisualisation reste disponible via npm run build.");
  process.exit(1);
}
console.log("Contrôle pré-lancement : aucun point bloquant.");
