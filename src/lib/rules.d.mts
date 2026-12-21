type AnyOperator = {
  slug: string;
  published: boolean;
  officialDomain: string;
  officialUrl: string;
  commercialUrl: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyConfig = Record<string, any>;

export declare const STATUSES: readonly string[];
export declare const ALLOWED_UTM_PARAMETERS: readonly string[];
export declare const REQUIRED_PUBLISHER_FIELDS: readonly string[];
export declare const REFERENCE_DOMAINS: readonly string[];
export declare const PUBLISHER_TYPES: readonly string[];
export declare function conditionalPublisherFields(siteConfig: AnyConfig): string[];
export declare function isBlank(value: unknown): boolean;
export declare function hostMatchesDomain(hostname: string, domain: string): boolean;
export declare function validateCommercialUrl(operator: AnyOperator): string[];
export declare function isDeclaredCommercialRelationship(operator: AnyOperator, siteConfig: AnyConfig): boolean;
export declare function relationshipProblems(operators: AnyOperator[], siteConfig: AnyConfig): string[];
export declare function validateCampaignUrl(operator: AnyOperator): string[];
export declare function withoutUtm(href: string): string;
export declare function usesCampaignUrl(operator: AnyOperator, siteConfig: AnyConfig): boolean;
export declare function resolveOperatorHref(operator: AnyOperator, siteConfig: AnyConfig): string;
export declare function operatorUrlsToAudit(
  operators: AnyOperator[],
  siteConfig: AnyConfig,
): { operator: string; published: boolean; expectedDomain: string; url: string }[];
export declare function productionBlockers(input: {
  siteConfig: AnyConfig;
  operators: AnyOperator[];
  audit: unknown;
  governmentLogoExists: boolean;
}): string[];
export declare function productionWarnings(input: {
  siteConfig: AnyConfig;
  operators: AnyOperator[];
  audit: unknown;
  evidenceExists: (relativePath: string) => boolean;
  now?: number;
}): string[];
