import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMYOOGA_OCCUPATIONAL_CATEGORIES,
  PDM_PILLARS,
  assertProgrammeApplicationTransition,
  normalizeProgrammeCode,
  normalizeSafeMinorAmount,
  validateApplicationInput,
  validateApplicationReview,
  validateBeneficiaryInput,
  validateFundingRequest,
  validateOrganisationInput,
  validatePolicyReview,
  validateProgrammeConfiguration,
} from '../governmentProgramme.policy.js';

const validProgramme = {
  programmeCode: 'PDM',
  name: 'Parish Development Model',
  sponsoringInstitution: 'Government of Uganda',
  responsibleImplementingAgency: 'Verified implementing authority',
  objectives: 'Support parish-level community enterprise development.',
  geographicalCoverage: ['UG-101', 'UG-102'],
  policyReference: 'OFFICIAL-PDM-POLICY',
  policyVersion: '2026-reviewed-copy-1',
  policyEffectiveAt: '2026-01-01T00:00:00.000Z',
  policyDocumentReference: 'secure-document-ref-001',
};

test('programme catalogue seeds all seven PDM pillars and the 18 supplied Emyooga categories', () => {
  assert.equal(PDM_PILLARS.length, 7);
  assert.equal(EMYOOGA_OCCUPATIONAL_CATEGORIES.length, 18);
  assert.equal(new Set(EMYOOGA_OCCUPATIONAL_CATEGORIES).size, 18);
});

test('programme code is normalized and limited to supported adapters', () => {
  assert.equal(normalizeProgrammeCode(' pdm '), 'PDM');
  assert.equal(normalizeProgrammeCode('Emyooga'), 'EMYOOGA');
  assert.throws(() => normalizeProgrammeCode('YLP'), { code: 'PROGRAMME_CODE_INVALID' });
});

test('programme configuration validates official policy provenance and returns only accepted fields', () => {
  const result = validateProgrammeConfiguration(validProgramme);
  assert.equal(result.programmeCode, 'PDM');
  assert.equal(result.policyReference, 'OFFICIAL-PDM-POLICY');
  assert.ok(result.policyEffectiveAt instanceof Date);
  assert.deepEqual(result.geographicalCoverage, ['UG-101', 'UG-102']);
  assert.throws(() => validateProgrammeConfiguration({ ...validProgramme, policyEffectiveAt: 'not-a-date' }), { code: 'PROGRAMME_POLICY_EFFECTIVE_DATE_INVALID' });
});

test('financial amount validation only accepts positive safe integer minor units', () => {
  assert.equal(normalizeSafeMinorAmount('12300'), 12300);
  for (const value of [0, -1, 1.5, '1.2', Number.MAX_SAFE_INTEGER + 1, '']) {
    assert.throws(() => normalizeSafeMinorAmount(value), { code: 'PROGRAMME_AMOUNT_INVALID' });
  }
});

test('organisation types are programme-specific', () => {
  assert.equal(validateOrganisationInput('PDM', { organisationType: 'enterprise_group', legalName: 'Community Enterprise Group' }).organisationType, 'ENTERPRISE_GROUP');
  assert.equal(validateOrganisationInput('EMYOOGA', { organisationType: 'emyooga_association', legalName: 'Boda Boda Association' }).organisationType, 'EMYOOGA_ASSOCIATION');
  assert.throws(() => validateOrganisationInput('PDM', { organisationType: 'EMYOOGA_ASSOCIATION', legalName: 'Wrong Type' }), { code: 'PROGRAMME_ORGANISATION_TYPE_INVALID' });
});

test('beneficiary capture requires a purpose-bound consent record reference', () => {
  const input = validateBeneficiaryInput({ subjectReference: 'member-123', consentReference: '507f1f77bcf86cd799439011' });
  assert.equal(input.beneficiaryType, 'INDIVIDUAL');
  assert.equal(input.consentReference, '507f1f77bcf86cd799439011');
  assert.throws(() => validateBeneficiaryInput({ subjectReference: 'member-123' }), { code: 'PROGRAMME_FIELD_INVALID' });
});

test('PDM PRF application requires valid applicant type and an organisation for enterprise groups', () => {
  const base = { applicationType: 'PRF_FINANCING_REQUEST', applicantType: 'HOUSEHOLD', applicantReference: 'member-123', requestedAmountMinor: 100000, purpose: 'Start a produce trading enterprise.', businessPlanReference: 'secure-doc-001' };
  assert.equal(validateApplicationInput('PDM', base).currency, 'UGX');
  assert.throws(() => validateApplicationInput('PDM', { ...base, applicantType: 'ENTERPRISE_GROUP' }), { code: 'PROGRAMME_ORGANISATION_REQUIRED' });
  assert.throws(() => validateApplicationInput('PDM', { ...base, currency: 'USD' }), { code: 'PROGRAMME_CURRENCY_NOT_ENABLED' });
});

test('Emyooga seed-capital applications require an association or SACCO reference', () => {
  const base = { applicationType: 'SEED_CAPITAL_REQUEST', applicantType: 'EMYOOGA_ASSOCIATION', applicantReference: 'assoc-123', organisationId: '507f1f77bcf86cd799439011', requestedAmountMinor: 500000, purpose: 'Purchase approved equipment for group production.', businessPlanReference: 'secure-doc-002' };
  assert.equal(validateApplicationInput('EMYOOGA', base).applicationType, 'SEED_CAPITAL_REQUEST');
  assert.throws(() => validateApplicationInput('EMYOOGA', { ...base, organisationId: '' }), { code: 'PROGRAMME_ORGANISATION_REQUIRED' });
});

test('policy verification cannot be recorded without three independent source attestations', () => {
  assert.throws(() => validatePolicyReview({ decision: 'VERIFIED' }), { code: 'PROGRAMME_POLICY_ATTESTATIONS_REQUIRED' });
  assert.equal(validatePolicyReview({ decision: 'VERIFIED', officialSourceReviewed: true, issuerConfirmed: true, effectiveDateConfirmed: true }).decision, 'VERIFIED');
  assert.throws(() => validatePolicyReview({ decision: 'REJECTED' }), { code: 'PROGRAMME_POLICY_REVIEW_REASON_REQUIRED' });
});

test('application approval requires all attestations and cannot exceed the request', () => {
  const attestations = { decision: 'APPROVED', approvedAmountMinor: 900, eligibilityEvidenceVerified: true, governanceEvidenceVerified: true, financialAssessmentCompleted: true };
  assert.equal(validateApplicationReview(attestations, 1000).approvedAmountMinor, 900);
  assert.throws(() => validateApplicationReview({ decision: 'APPROVED', approvedAmountMinor: 900 }, 1000), { code: 'PROGRAMME_APPLICATION_REVIEW_ATTESTATIONS_REQUIRED' });
  assert.throws(() => validateApplicationReview({ ...attestations, approvedAmountMinor: 1001 }, 1000), { code: 'PROGRAMME_APPROVED_AMOUNT_EXCEEDS_REQUEST' });
});

test('application rejection and funding requests require auditable reasons and references', () => {
  assert.throws(() => validateApplicationReview({ decision: 'REJECTED' }, 100), { code: 'PROGRAMME_APPLICATION_REJECTION_REASON_REQUIRED' });
  assert.equal(validateApplicationReview({ decision: 'REJECTED', reason: 'Eligibility evidence did not satisfy policy.' }, 100).decision, 'REJECTED');
  assert.deepEqual(validateFundingRequest({ fundingRequestReference: 'REQ-001', fundingAuthority: 'Authorised Government Institution' }), {
    fundingRequestReference: 'REQ-001', fundingAuthority: 'Authorised Government Institution',
  });
});


test('programme application lifecycle accepts only declared forward transitions', () => {
  assert.deepEqual(assertProgrammeApplicationTransition('DRAFT', 'SUBMITTED'), {
    fromStatus: 'DRAFT', toStatus: 'SUBMITTED',
  });
  assert.deepEqual(assertProgrammeApplicationTransition('SUBMITTED', 'APPROVED_AWAITING_FUNDING'), {
    fromStatus: 'SUBMITTED', toStatus: 'APPROVED_AWAITING_FUNDING',
  });
  assert.deepEqual(assertProgrammeApplicationTransition('APPROVED_AWAITING_FUNDING', 'FUNDING_REQUESTED'), {
    fromStatus: 'APPROVED_AWAITING_FUNDING', toStatus: 'FUNDING_REQUESTED',
  });
});

test('programme application lifecycle rejects skipped, reverse and terminal-state transitions', () => {
  for (const [from, to] of [
    ['DRAFT', 'APPROVED_AWAITING_FUNDING'],
    ['SUBMITTED', 'FUNDING_REQUESTED'],
    ['FUNDING_REQUESTED', 'REJECTED'],
    ['REJECTED', 'SUBMITTED'],
    ['UNKNOWN', 'SUBMITTED'],
  ]) {
    assert.throws(() => assertProgrammeApplicationTransition(from, to), {
      code: from === 'UNKNOWN' ? 'PROGRAMME_APPLICATION_STATE_INVALID' : 'PROGRAMME_APPLICATION_TRANSITION_INVALID',
    });
  }
});
