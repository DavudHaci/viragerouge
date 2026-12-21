import test from "node:test";
import assert from "node:assert/strict";
import {
  conditionalPublisherFields,
  isDeclaredCommercialRelationship,
  isPendingFranceCheck,
  isValidFranceCheck,
  relationshipProblems,
  resolveAuditStatus,
  resolveOperatorHref,
  validateCampaignUrl,
} from "../src/lib/rules.mjs";

const now = Date.parse("2026-12-21T12:00:00Z");
const op = { slug: "x", officialDomain: "x.fr", officialUrl: "https://www.x.fr/", commercialUrl: null, commercialRelationship: null };
const declared = { operatorSlug: "x", partner: "X", type: "forfait", description: "Forfait mensuel.", affectsOrdering: false };
const documented = { partner: "X", type: "forfait", documentedBy: "contrat", startDate: "2026-12-01" };
const check = { date: "2026-12-20", url: op.officialUrl, finalUrl: op.officialUrl, testCountry: "FR", result: "PASS", evidence: "e.png" };
const audit = (over) =>
  resolveAuditStatus({
    category: "operator", automatedStatus: "FAIL", flags: ["HTTP_403", "TEST_OUTSIDE_FRANCE"], checks: [check],
    testCountry: "AZ", expectedDomain: "x.fr", now, evidenceExists: () => true, ...over,
  }).status;

test("a paid relationship without a tracking URL is still labelled", () => {
  const cfg = { ACTUAL_COMMERCIAL_RELATIONSHIPS: [declared] };
  assert.equal(isDeclaredCommercialRelationship(op, cfg), true);
  assert.equal(resolveOperatorHref(op, cfg), op.officialUrl);
  assert.equal(isDeclaredCommercialRelationship(op, { ACTUAL_COMMERCIAL_RELATIONSHIPS: [] }), false);
});

test("site config and operator data must agree on relationships", () => {
  const cfg = { ACTUAL_COMMERCIAL_RELATIONSHIPS: [declared] };
  assert.deepEqual(relationshipProblems([op], cfg), []);
  assert.equal(relationshipProblems([op], { ACTUAL_COMMERCIAL_RELATIONSHIPS: [{ ...declared, type: null }] }).length, 1);
  assert.deepEqual(relationshipProblems([{ ...op, commercialRelationship: documented }], cfg), []);
  assert.equal(relationshipProblems([{ ...op, commercialRelationship: documented }], {}).length, 1);
  assert.equal(relationshipProblems([{ ...op, commercialUrl: "https://www.x.fr/?utm_source=a" }], {}).length, 1);
  assert.deepEqual(relationshipProblems([op], {}), []);
});

test("a recent French check with a screenshot settles a page the script cannot see", () => {
  assert.equal(audit({}), "PASS");
  assert.equal(audit({ automatedStatus: "MANUAL REVIEW REQUIRED", flags: ["JS_RENDERED_CONTENT", "TEST_OUTSIDE_FRANCE"] }), "PASS");
  assert.equal(audit({ category: "reference", flags: ["HTTP_403"] }), "PASS");
});

test("a French check never hides a real defect", () => {
  for (const flag of ["UNEXPECTED_FINAL_DOMAIN", "TLS_INVALID", "HTTP_404", "PARKING_PAGE", "HREF_MISMATCH"]) {
    assert.equal(audit({ flags: [flag, "TEST_OUTSIDE_FRANCE"] }), "FAIL", flag);
  }
});

test("missing, foreign, old, off-domain or unproven checks do not count", () => {
  assert.equal(audit({ checks: [] }), "FAIL");
  assert.equal(audit({ checks: [], flags: ["TEST_OUTSIDE_FRANCE"], automatedStatus: "MANUAL REVIEW REQUIRED" }), "MANUAL REVIEW REQUIRED");
  assert.equal(audit({ checks: [{ ...check, testCountry: "AZ" }] }), "FAIL");
  assert.equal(audit({ checks: [check, { ...check, date: "2026-12-21", result: "FAIL" }] }), "FAIL");
  const valid = (over, exists = true) =>
    isValidFranceCheck({ ...check, ...over }, { expectedDomain: "x.fr", now, evidenceExists: () => exists });
  assert.equal(valid({}), true);
  assert.equal(valid({ date: "2026-11-01" }), false);
  assert.equal(valid({ date: "2027-01-01" }), false);
  assert.equal(valid({ finalUrl: "https://other.com/" }), false);
  assert.equal(valid({ evidence: undefined }), false);
  assert.equal(valid({}, false), false);
});

test("a campaign link is the official page plus UTM parameters only, and is not a paid label", () => {
  const good = { ...op, campaignUrl: "https://www.x.fr/?utm_source=a&utm_id=1" };
  assert.deepEqual(validateCampaignUrl(good), []);
  assert.equal(resolveOperatorHref(good, {}), good.campaignUrl);
  assert.equal(isDeclaredCommercialRelationship(good, {}), false);
  for (const campaignUrl of ["https://www.y.fr/?utm_source=a", "https://www.x.fr/?utm_source=a&btag=1", "https://www.x.fr/autre?utm_source=a", "x"]) {
    const bad = { ...op, campaignUrl };
    assert.ok(validateCampaignUrl(bad).length > 0, campaignUrl);
    assert.equal(resolveOperatorHref(bad, {}), op.officialUrl);
  }
});

test("a missing French check is pending, a broken link is not", () => {
  assert.equal(isPendingFranceCheck({ status: "FAIL", flags: ["HTTP_403", "TEST_OUTSIDE_FRANCE"] }), true);
  assert.equal(isPendingFranceCheck({ status: "PASS", flags: [] }), false);
  assert.equal(isPendingFranceCheck({ status: "FAIL", flags: ["HTTP_404", "TEST_OUTSIDE_FRANCE"] }), false);
  assert.equal(isPendingFranceCheck({ status: "FAIL", flags: ["UNEXPECTED_FINAL_DOMAIN"] }), false);
  assert.equal(isPendingFranceCheck({ status: "FAIL", flags: ["TEST_OUTSIDE_FRANCE"], browserCheckFailed: true }), false);
});

test("legal notice fields depend on the publisher type", () => {
  assert.deepEqual(conditionalPublisherFields({ PUBLISHER_TYPE: "company" }), ["PUBLISHER_REGISTRATION", "PUBLISHER_SHARE_CAPITAL"]);
  assert.deepEqual(conditionalPublisherFields({ PUBLISHER_TYPE: "individual" }), []);
});
