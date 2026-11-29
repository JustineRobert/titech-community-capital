import test from 'node:test';
import assert from 'node:assert/strict';
import { assertMindCareFeatureEnabled, resolveMindCareFeatureFlags } from '../../../modules/mindcare/mindcare.featureFlags.js';

test('all MindCare service capabilities default off and production approval is immutable false', () => {
  const flags = resolveMindCareFeatureFlags({});
  for (const key of ['platformEnabled', 'wellness', 'communitySupport', 'providerDirectory', 'appointments', 'clinical', 'telehealth', 'crisisEscalation', 'minorAccess']) {
    assert.equal(flags[key], false, `${key} must default closed`);
  }
  assert.equal(flags.productionApproved, false);
});

test('wellness requires platform enablement, its own switch and reviewed content', () => {
  assert.equal(resolveMindCareFeatureFlags({ MINDCARE_WELLNESS_ENABLED: 'true', MINDCARE_WELLNESS_CONTENT_REVIEWED: 'true' }).wellness, false);
  assert.equal(resolveMindCareFeatureFlags({ MINDCARE_ENABLED: 'true', MINDCARE_WELLNESS_ENABLED: 'true' }).wellness, false);
  assert.equal(resolveMindCareFeatureFlags({ MINDCARE_ENABLED: 'true', MINDCARE_WELLNESS_ENABLED: 'true', MINDCARE_WELLNESS_CONTENT_REVIEWED: 'true' }).wellness, true);
});

test('clinical services require explicit approval and an authorized facility', () => {
  const partial = { MINDCARE_ENABLED: 'true', MINDCARE_CLINICAL_ENABLED: 'true', MINDCARE_CLINICAL_APPROVAL_VERIFIED: 'true' };
  assert.equal(resolveMindCareFeatureFlags(partial).clinical, false);
  assert.equal(resolveMindCareFeatureFlags({ ...partial, MINDCARE_FACILITY_AUTHORIZATION_VERIFIED: 'true' }).clinical, true);
});

test('appointments, telehealth and provider directory are independently gated', () => {
  const env = {
    MINDCARE_ENABLED: 'true',
    MINDCARE_PROVIDER_DIRECTORY_ENABLED: 'true',
    MINDCARE_PROVIDER_VERIFICATION_PROCESS_APPROVED: 'true',
    MINDCARE_APPOINTMENTS_ENABLED: 'true',
    MINDCARE_APPOINTMENT_OPERATIONS_VERIFIED: 'true',
    MINDCARE_CLINICAL_ENABLED: 'true',
    MINDCARE_CLINICAL_APPROVAL_VERIFIED: 'true',
    MINDCARE_FACILITY_AUTHORIZATION_VERIFIED: 'true',
    MINDCARE_TELEHEALTH_ENABLED: 'true',
  };
  const flags = resolveMindCareFeatureFlags(env);
  assert.equal(flags.providerDirectory, true);
  assert.equal(flags.appointments, true);
  assert.equal(flags.clinical, true);
  assert.equal(flags.telehealth, false);
  assert.equal(resolveMindCareFeatureFlags({ ...env, MINDCARE_TELEHEALTH_REGULATORY_APPROVED: 'true' }).telehealth, true);
});

test('crisis and minor-user pathways require separate operational and safeguarding approvals', () => {
  const crisis = { MINDCARE_ENABLED: 'true', MINDCARE_CRISIS_ESCALATION_ENABLED: 'true', MINDCARE_CRISIS_PROTOCOL_APPROVED: 'true', MINDCARE_CRISIS_OPERATIONS_VERIFIED: 'true' };
  assert.equal(resolveMindCareFeatureFlags(crisis).crisisEscalation, false);
  assert.equal(resolveMindCareFeatureFlags({ ...crisis, MINDCARE_HUMAN_RESPONSE_COVERAGE_VERIFIED: 'true' }).crisisEscalation, true);
  const minors = { MINDCARE_ENABLED: 'true', MINDCARE_MINOR_ACCESS_ENABLED: 'true', MINDCARE_MINOR_LEGAL_REVIEW_APPROVED: 'true' };
  assert.equal(resolveMindCareFeatureFlags(minors).minorAccess, false);
  assert.equal(resolveMindCareFeatureFlags({ ...minors, MINDCARE_MINOR_SAFEGUARDING_APPROVED: 'true' }).minorAccess, true);
});

test('disabled capabilities fail closed with a stable service-unavailable code', () => {
  assert.throws(() => assertMindCareFeatureEnabled('clinical', {}), (error) => error.code === 'MINDCARE_FEATURE_NOT_ENABLED' && error.statusCode === 503);
  assert.throws(() => assertMindCareFeatureEnabled('unknownFeature', {}), (error) => error.code === 'MINDCARE_FEATURE_NOT_ENABLED');
  assert.equal(assertMindCareFeatureEnabled('wellness', { MINDCARE_ENABLED: 'true', MINDCARE_WELLNESS_ENABLED: 'true', MINDCARE_WELLNESS_CONTENT_REVIEWED: 'true' }), true);
});
