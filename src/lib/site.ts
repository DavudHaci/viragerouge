import siteConfigJson from "../../config/site.config.json";
import operatorsJson from "@/data/operators.json";
import { isBlank, resolveOperatorHref, usesCampaignUrl, isDeclaredCommercialRelationship } from "./rules.mjs";

export type VerificationStatus = "PASS" | "FAIL" | "MANUAL REVIEW REQUIRED";

export type CommercialRelationshipDeclaration = {
  operatorSlug: string;
  /** Optional: the affiliate network, when the operator does not pay directly. */
  partner?: string;
  /** Payment model as shown to readers. null = not supplied yet, blocks production. */
  type: string | null;
  affectsOrdering: false;
};

export type SiteConfig = {
  WEBSITE_NAME: string;
  WEBSITE_DOMAIN: string | null;
  PUBLISHER_TYPE: "company" | "sole_trader" | "individual" | null;
  PUBLISHER_NAME: string | null;
  PUBLISHER_LEGAL_STATUS: string | null;
  PUBLISHER_REGISTRATION: string | null;
  PUBLISHER_SHARE_CAPITAL: string | null;
  PUBLISHER_VAT_NUMBER: string | null;
  COUNTRY_OF_ESTABLISHMENT: string | null;
  PUBLISHER_ESTABLISHED_IN_EEA: boolean | null;
  EU_REPRESENTATIVE: string | null;
  PUBLISHER_ADDRESS: string | null;
  PUBLISHER_PHONE: string | null;
  CONTACT_EMAIL: string | null;
  EMAIL_PROVIDER: string | null;
  PUBLICATION_DIRECTOR: string | null;
  EDITORIAL_MANAGER: string | null;
  DATA_CONTROLLER: string | null;
  DPO_CONTACT: string | null;
  HOSTING_PROVIDER: string | null;
  HOSTING_ADDRESS: string | null;
  HOSTING_PHONE: string | null;
  HOSTING_DATA_LOCATION: string | null;
  DATA_TRANSFERS_OUTSIDE_EEA: string | null;
  SERVER_LOG_RETENTION: string | null;
  CONTACT_DATA_RETENTION: string | null;
  USES_ANALYTICS_OR_ADS_TAGS: boolean | null;
  ACTUAL_COMMERCIAL_RELATIONSHIPS: CommercialRelationshipDeclaration[];
  COMMERCIAL_RELATIONSHIPS_CONFIRMED: boolean;
  GOVERNMENT_LOGO_PATH: string | null;
  LAST_EDITORIAL_REVIEW: string;
};

export type BrowserCheck = {
  date: string;
  url: string;
  testCountry: string;
  finalUrl: string;
  observation: string;
  result: VerificationStatus;
  reason?: string;
  /** Screenshot path relative to the project root; required for a PASS from France to count. */
  evidence?: string;
};

export type Operator = {
  name: string;
  slug: string;
  published: boolean;
  unpublishedReason?: string;
  legalEntity: string;
  legalDetailsFromOperatorSite: string;
  officialDomain: string;
  anjRegisteredSites: string[];
  anjCategories: string[];
  authorisedCategory: string;
  officialUrl: string;
  /** officialUrl plus standard UTM parameters; not evidence of a commercial relationship. */
  campaignUrl: string | null;
  commercialUrl: string | null;
  commercialRelationship: {
    partner: string;
    type: string;
    documentedBy: string;
    startDate: string;
    allowedParameters?: string[];
  } | null;
  logoPath: string | null;
  logoAuthorisation?: string;
  licenceReference: { sportsBetting: string; source: string; status: VerificationStatus; note: string };
  regulatorySource: string;
  anjRegisterCheck: { date: string; status: VerificationStatus; evidence: string };
  lastVerified: string;
  destinationVerificationStatus: VerificationStatus;
  browserChecks: BrowserCheck[];
  termsUrl: string | null;
  shortDescription: string;
  description: string;
  limitations: string[];
  responsibleGamblingInformation: string;
  sections: {
    presentation: string[];
    legalIdentity: string[];
    authorisedActivities: string[];
    terms: string[];
    restrictions: string[];
    playerProtection: string[];
  };
  officialSources: { label: string; url: string }[];
};

export const siteConfig = siteConfigJson as unknown as SiteConfig;
export const allOperators = operatorsJson as Operator[];
export const publishedOperators = allOperators.filter((o) => o.published);

export const isProduction = process.env.SITE_ENV === "production";

export const siteUrl = siteConfig.WEBSITE_DOMAIN ?? "http://localhost:3000";

type PublisherField = Exclude<
  keyof SiteConfig,
  | "ACTUAL_COMMERCIAL_RELATIONSHIPS"
  | "COMMERCIAL_RELATIONSHIPS_CONFIRMED"
  | "GOVERNMENT_LOGO_PATH"
  | "PUBLISHER_TYPE"
  | "PUBLISHER_ESTABLISHED_IN_EEA"
  | "USES_ANALYTICS_OR_ADS_TAGS"
>;

/**
 * Publisher details for display. Missing values render as an explicit preview marker;
 * production builds never reach this branch because scripts/prelaunch-check.mjs blocks them.
 */
export function publisher(field: PublisherField): string {
  const value = siteConfig[field];
  if (!isBlank(value)) return value as string;
  if (isProduction) throw new Error(`Configuration éditeur manquante en production : ${field}`);
  return `[À compléter : ${field}]`;
}

/** Payment model for display, with an explicit marker while it is missing. */
export function relationshipSummary(r: CommercialRelationshipDeclaration): string {
  if (isBlank(r.type) && isProduction) throw new Error(`Type de rémunération manquant : ${r.operatorSlug}`);
  const type = isBlank(r.type) ? "[À compléter : TYPE DE RÉMUNÉRATION]" : r.type;
  return `Rémunération : ${type}${isBlank(r.partner) ? "" : `, versée par ${r.partner}`}.`;
}

export function operatorHref(op: Operator): string {
  return resolveOperatorHref(op, siteConfig);
}

export function hasCampaignLink(op: Operator): boolean {
  return usesCampaignUrl(op, siteConfig);
}

export function isSponsored(op: Operator): boolean {
  return isDeclaredCommercialRelationship(op, siteConfig);
}

const countryNames = new Intl.DisplayNames(["fr"], { type: "region" });
export function countryNameFr(code: string): string {
  return countryNames.of(code) ?? code;
}

export function formatDateFr(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export const JIS = {
  url: "https://www.joueurs-info-service.fr/",
  phone: "09 74 75 13 13",
  phoneHref: "tel:+33974751313",
};

export const ANJ_REGISTER_URL = "https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees";
export const ANJ_EXCLUSION_URL = "https://interdictiondejeux.anj.fr/";
