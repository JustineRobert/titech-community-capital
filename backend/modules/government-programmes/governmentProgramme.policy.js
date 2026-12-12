/**
 * Pure domain policy for TITech's government/community development programme
 * workspace. No HTTP, persistence, external authority or financial posting.
 * Programme rules remain effective-dated and evidence-backed; seed catalogues
 * are configurable starting points, not automatic eligibility decisions.
 */

export const GOVERNMENT_PROGRAMME_CODES = Object.freeze(['PDM', 'EMYOOGA']);

export const PDM_PILLARS = Object.freeze([
  Object.freeze({ code: 'AGRICULTURAL_VALUE_CHAIN', label: 'Agricultural Value Chain Development' }),
  Object.freeze({ code: 'INFRASTRUCTURE_ECONOMIC_SERVICES', label: 'Infrastructure and Economic Services' }),
  Object.freeze({ code: 'FINANCIAL_INCLUSION', label: 'Financial Inclusion' }),
  Object.freeze({ code: 'SOCIAL_SERVICES', label: 'Social Services' }),
  Object.freeze({ code: 'COMMUNITY_MOBILISATION', label: 'Community Mobilisation and Mindset Change' }),
  Object.freeze({ code: 'PARISH_MANAGEMENT_INFORMATION', label: 'Parish-Based Management Information' }),
  Object.freeze({ code: 'GOVERNANCE_ADMINISTRATION', label: 'Governance and Administration' }),
]);

// The 18-category list is initial reference data from the supplied 2023
// implementation-guideline brief. It is not an immutable eligibility rule.
export const EMYOOGA_OCCUPATIONAL_CATEGORIES = Object.freeze([
  'BODA_BODA_OPERATORS', 'WOMEN_ENTREPRENEURS', 'CARPENTERS', 'SALON_OPERATORS',
  'TAXI_OPERATORS', 'RESTAURANT_OWNERS', 'WELDERS', 'MARKET_VENDORS',
  'YOUTH_LEADERS', 'PERSONS_WITH_DISABILITIES', 'PRODUCE_DEALERS', 'MECHANICS',
  'TAILORS', 'JOURNALISTS', 'PERFORMING_ARTISTS', 'VETERANS', 'FISHERMEN',
  'ELECTED_LOCAL_LEADERS',
]);

export const PROGRAMME_ORGANISATION_TYPES = Object.freeze({
  PDM: Object.freeze(['PDM_SACCO', 'ENTERPRISE_GROUP', 'COMMUNITY_GROUP', 'COOPERATIVE']),
  EMYOOGA: Object.freeze(['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO']),
});

export const PROGRAMME_APPLICATION_TYPES = Object.freeze({
  PDM: Object.freeze(['PRF_FINANCING_REQUEST']),
  EMYOOGA: Object.freeze(['SEED_CAPITAL_REQUEST']),
});

export const PROGRAMME_APPLICATION_STATES = Object.freeze([
  'DRAFT', 'SUBMITTED', 'APPROVED_AWAITING_FUNDING', 'FUNDING_REQUESTED', 'REJECTED', 'CANCELLED',
]);

export const PROGRAMME_APPLICATION_TRANSITIONS = Object.freeze({
  DRAFT: Object.freeze(['SUBMITTED', 'CANCELLED']),
  SUBMITTED: Object.freeze(['APPROVED_AWAITING_FUNDING', 'REJECTED']),
  APPROVED_AWAITING_FUNDING: Object.freeze(['FUNDING_REQUESTED', 'CANCELLED']),
  FUNDING_REQUESTED: Object.freeze([]),
  REJECTED: Object.freeze([]),
  CANCELLED: Object.freeze([]),
});

export function assertProgrammeApplicationTransition(fromStatus, toStatus) {
  const from = String(fromStatus ?? '').trim().toUpperCase();
  const to = String(toStatus ?? '').trim().toUpperCase();
  if (!PROGRAMME_APPLICATION_STATES.includes(from) || !PROGRAMME_APPLICATION_STATES.includes(to)) {
    throw policyError('Programme application state is not recognized.', 'PROGRAMME_APPLICATION_STATE_INVALID', 409);
  }
  if (!PROGRAMME_APPLICATION_TRANSITIONS[from]?.includes(to)) {
    throw policyError(`Programme application transition ${from} → ${to} is not permitted.`, 'PROGRAMME_APPLICATION_TRANSITION_INVALID', 409);
  }
  return { fromStatus: from, toStatus: to };
}

function policyError(message, code, statusCode = 422) {
  return Object.assign(new Error(message), { code, statusCode });
}

export function normalizeProgrammeCode(value) {
  const code = String(value ?? '').trim().toUpperCase();
  if (!GOVERNMENT_PROGRAMME_CODES.includes(code)) {
    throw policyError('Programme code must be PDM or EMYOOGA.', 'PROGRAMME_CODE_INVALID');
  }
  return code;
}

export function requiredProgrammeText(value, field, { min = 1, max = 240 } = {}) {
  const normalized = String(value ?? '').trim();
  if (normalized.length < min || normalized.length > max) {
    throw policyError(`${field} must contain ${min}–${max} characters.`, 'PROGRAMME_FIELD_INVALID');
  }
  return normalized;
}

export function normalizeSafeMinorAmount(value, field = 'amountMinor') {
  const candidate = typeof value === 'string' && /^\d+$/.test(value.trim())
    ? Number(value.trim())
    : value;
  if (!Number.isSafeInteger(candidate) || candidate < 1) {
    throw policyError(`${field} must be a positive safe integer in UGX minor units.`, 'PROGRAMME_AMOUNT_INVALID');
  }
  return candidate;
}

export function validateProgrammeConfiguration(payload = {}) {
  const programmeCode = normalizeProgrammeCode(payload.programmeCode);
  const policyEffectiveAt = new Date(payload.policyEffectiveAt);
  if (!payload.policyEffectiveAt || !Number.isFinite(policyEffectiveAt.getTime())) {
    throw policyError('An effective date from the cited programme policy is required.', 'PROGRAMME_POLICY_EFFECTIVE_DATE_INVALID');
  }
  const geographicalCoverage = Array.isArray(payload.geographicalCoverage)
    ? [...new Set(payload.geographicalCoverage.map((entry) => String(entry ?? '').trim().toUpperCase()).filter(Boolean))]
    : [];
  if (geographicalCoverage.length > 250 || geographicalCoverage.some((entry) => entry.length > 80)) {
    throw policyError('Geographical coverage must contain no more than 250 bounded reference codes.', 'PROGRAMME_GEOGRAPHY_INVALID');
  }
  return {
    programmeCode,
    name: requiredProgrammeText(payload.name, 'Programme name', { min: 3, max: 160 }),
    sponsoringInstitution: requiredProgrammeText(payload.sponsoringInstitution, 'Sponsoring institution', { min: 2, max: 180 }),
    responsibleImplementingAgency: requiredProgrammeText(payload.responsibleImplementingAgency, 'Responsible implementing agency', { min: 2, max: 180 }),
    objectives: requiredProgrammeText(payload.objectives, 'Programme objectives', { min: 10, max: 1800 }),
    geographicalCoverage,
    policyReference: requiredProgrammeText(payload.policyReference, 'Policy reference', { min: 3, max: 160 }),
    policyVersion: requiredProgrammeText(payload.policyVersion, 'Policy version', { min: 1, max: 80 }),
    policyEffectiveAt,
    policyDocumentReference: requiredProgrammeText(payload.policyDocumentReference, 'Policy document reference', { min: 3, max: 240 }),
  };
}

export function validateOrganisationInput(programmeCodeValue, payload = {}) {
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const organisationType = String(payload.organisationType ?? '').trim().toUpperCase();
  if (!PROGRAMME_ORGANISATION_TYPES[programmeCode].includes(organisationType)) {
    throw policyError(`Organisation type is not valid for ${programmeCode}.`, 'PROGRAMME_ORGANISATION_TYPE_INVALID');
  }
  return {
    organisationType,
    legalName: requiredProgrammeText(payload.legalName, 'Organisation legal name', { min: 2, max: 180 }),
    registrationReference: payload.registrationReference ? requiredProgrammeText(payload.registrationReference, 'Registration reference', { max: 120 }) : null,
    districtCode: payload.districtCode ? requiredProgrammeText(payload.districtCode, 'District code', { max: 80 }).toUpperCase() : null,
    parishCode: payload.parishCode ? requiredProgrammeText(payload.parishCode, 'Parish code', { max: 80 }).toUpperCase() : null,
    membershipCount: payload.membershipCount === undefined ? null : normalizeSafeCount(payload.membershipCount, 'membershipCount'),
    evidenceReferences: normalizeReferences(payload.evidenceReferences, 'evidenceReferences'),
  };
}

export function validateBeneficiaryInput(payload = {}) {
  return {
    subjectReference: requiredProgrammeText(payload.subjectReference, 'Subject reference', { min: 3, max: 128 }),
    beneficiaryType: requiredProgrammeText(payload.beneficiaryType || 'INDIVIDUAL', 'Beneficiary type', { max: 60 }).toUpperCase(),
    occupationalCategory: payload.occupationalCategory ? requiredProgrammeText(payload.occupationalCategory, 'Occupational category', { max: 80 }).toUpperCase() : null,
    districtCode: payload.districtCode ? requiredProgrammeText(payload.districtCode, 'District code', { max: 80 }).toUpperCase() : null,
    parishCode: payload.parishCode ? requiredProgrammeText(payload.parishCode, 'Parish code', { max: 80 }).toUpperCase() : null,
    consentReference: requiredProgrammeText(payload.consentReference, 'Purpose-bound consent reference', { min: 3, max: 160 }),
    identityEvidenceReference: payload.identityEvidenceReference ? requiredProgrammeText(payload.identityEvidenceReference, 'Identity evidence reference', { max: 240 }) : null,
  };
}

export function validateApplicationInput(programmeCodeValue, payload = {}) {
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const applicationType = String(payload.applicationType ?? '').trim().toUpperCase();
  if (!PROGRAMME_APPLICATION_TYPES[programmeCode].includes(applicationType)) {
    throw policyError(`Application type is not supported for ${programmeCode}.`, 'PROGRAMME_APPLICATION_TYPE_INVALID');
  }
  const applicantType = String(payload.applicantType ?? '').trim().toUpperCase();
  const validApplicants = programmeCode === 'PDM'
    ? ['HOUSEHOLD', 'ENTERPRISE_GROUP']
    : ['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'];
  if (!validApplicants.includes(applicantType)) {
    throw policyError(`Applicant type is not supported for ${programmeCode}.`, 'PROGRAMME_APPLICANT_TYPE_INVALID');
  }
  const applicantReference = requiredProgrammeText(payload.applicantReference, 'Applicant reference', { min: 3, max: 128 });
  const organisationId = payload.organisationId ? requiredProgrammeText(payload.organisationId, 'Organisation identifier', { max: 64 }) : null;
  if ((programmeCode === 'EMYOOGA' || applicantType === 'ENTERPRISE_GROUP') && !organisationId) {
    throw policyError('A verified programme organisation is required for this applicant type.', 'PROGRAMME_ORGANISATION_REQUIRED');
  }
  return {
    applicationType,
    applicantType,
    applicantReference,
    organisationId,
    requestedAmountMinor: normalizeSafeMinorAmount(payload.requestedAmountMinor, 'requestedAmountMinor'),
    currency: String(payload.currency ?? 'UGX').trim().toUpperCase() === 'UGX' ? 'UGX' : invalidCurrency(),
    purpose: requiredProgrammeText(payload.purpose, 'Financing purpose', { min: 10, max: 1200 }),
    businessPlanReference: requiredProgrammeText(payload.businessPlanReference, 'Business plan evidence reference', { min: 3, max: 240 }),
    evidenceReferences: normalizeReferences(payload.evidenceReferences, 'evidenceReferences'),
  };
}

export function validatePolicyReview(payload = {}) {
  const decision = String(payload.decision ?? '').trim().toUpperCase();
  if (!['VERIFIED', 'REJECTED'].includes(decision)) {
    throw policyError('Policy review decision must be VERIFIED or REJECTED.', 'PROGRAMME_POLICY_REVIEW_DECISION_INVALID');
  }
  const reason = payload.reason ? requiredProgrammeText(payload.reason, 'Policy review reason', { max: 1000 }) : null;
  if (decision === 'REJECTED' && !reason) throw policyError('A reason is required to reject a programme policy reference.', 'PROGRAMME_POLICY_REVIEW_REASON_REQUIRED');
  if (decision === 'VERIFIED' && (payload.officialSourceReviewed !== true || payload.issuerConfirmed !== true || payload.effectiveDateConfirmed !== true)) {
    throw policyError('Policy verification requires explicit source, issuer and effective-date review attestations.', 'PROGRAMME_POLICY_ATTESTATIONS_REQUIRED');
  }
  return { decision, reason, officialSourceReviewed: decision === 'VERIFIED', issuerConfirmed: decision === 'VERIFIED', effectiveDateConfirmed: decision === 'VERIFIED' };
}

export function validateApplicationReview(payload = {}, requestedAmountMinor) {
  const decision = String(payload.decision ?? '').trim().toUpperCase();
  if (!['APPROVED', 'REJECTED'].includes(decision)) {
    throw policyError('Application decision must be APPROVED or REJECTED.', 'PROGRAMME_APPLICATION_DECISION_INVALID');
  }
  const reason = payload.reason ? requiredProgrammeText(payload.reason, 'Review reason', { max: 1000 }) : null;
  if (decision === 'REJECTED' && !reason) throw policyError('A reason is required to reject an application.', 'PROGRAMME_APPLICATION_REJECTION_REASON_REQUIRED');
  let approvedAmountMinor = null;
  if (decision === 'APPROVED') {
    if (payload.eligibilityEvidenceVerified !== true || payload.governanceEvidenceVerified !== true || payload.financialAssessmentCompleted !== true) {
      throw policyError('Approval requires eligibility, governance and financial-assessment attestations.', 'PROGRAMME_APPLICATION_REVIEW_ATTESTATIONS_REQUIRED');
    }
    approvedAmountMinor = normalizeSafeMinorAmount(payload.approvedAmountMinor, 'approvedAmountMinor');
    if (approvedAmountMinor > requestedAmountMinor) {
      throw policyError('Approved amount cannot exceed the requested amount.', 'PROGRAMME_APPROVED_AMOUNT_EXCEEDS_REQUEST');
    }
  }
  return { decision, reason, approvedAmountMinor };
}

export function validateFundingRequest(payload = {}) {
  return {
    fundingRequestReference: requiredProgrammeText(payload.fundingRequestReference, 'Funding request reference', { min: 3, max: 180 }),
    fundingAuthority: requiredProgrammeText(payload.fundingAuthority, 'Funding authority', { min: 2, max: 180 }),
  };
}

export function normalizeSafeCount(value, field = 'count') {
  const candidate = typeof value === 'string' && /^\d+$/.test(value.trim()) ? Number(value.trim()) : value;
  if (!Number.isSafeInteger(candidate) || candidate < 0 || candidate > 1_000_000_000) {
    throw policyError(`${field} must be a non-negative safe integer.`, 'PROGRAMME_COUNT_INVALID');
  }
  return candidate;
}

function normalizeReferences(value, field) {
  const list = Array.isArray(value) ? value : [];
  if (list.length > 30) throw policyError(`${field} supports no more than 30 references.`, 'PROGRAMME_EVIDENCE_LIMIT_EXCEEDED');
  return [...new Set(list.map((item) => String(item ?? '').trim()).filter(Boolean))].map((item) => {
    if (item.length > 240) throw policyError(`${field} contains an overlong reference.`, 'PROGRAMME_EVIDENCE_REFERENCE_INVALID');
    return item;
  });
}

function invalidCurrency() {
  throw policyError('Only UGX is enabled for this programme release.', 'PROGRAMME_CURRENCY_NOT_ENABLED');
}
