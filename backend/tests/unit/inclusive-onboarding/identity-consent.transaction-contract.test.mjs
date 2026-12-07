import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const service = await readFile(new URL('../../../modules/identity-onboarding/identityOnboarding.service.js', import.meta.url), 'utf8');
const consentService = await readFile(new URL('../../../modules/consent/services/consentService.js', import.meta.url), 'utf8');
const consentRepository = await readFile(new URL('../../../modules/consent/repositories/consentRepository.js', import.meta.url), 'utf8');

function functionBody(source, name) {
  const start = source.indexOf(`export async function ${name}(`);
  assert.notEqual(start, -1, `missing exported function ${name}`);
  const next = source.indexOf('\nexport async function ', start + 1);
  return source.slice(start, next < 0 ? source.length : next);
}

test('participant identity submission, review and appeal commit KYC state and audit in one transaction', () => {
  assert.match(service, /const session = await mongoose\.startSession\(\)/);
  assert.match(service, /session\.withTransaction\(/);
  assert.match(service, /await session\.endSession\(\)/);

  for (const [name, modelMutation] of [
    ['submitIdentityCredential', 'record.save({ session })'],
    ['reviewIdentityCredential', 'target.save({ session })'],
    ['appealIdentityDecision', 'record.save({ session })'],
  ]) {
    const body = functionBody(service, name);
    assert.match(body, /withAuditTransaction\(async\s*\(session\)\s*=>/s, `${name} must execute in a MongoDB transaction`);
    assert.ok(body.includes(modelMutation), `${name} must persist its KYC mutation in the transaction`);
    assert.match(body, /writeAudit\([\s\S]*?session\)/, `${name} must append its audit event in the same transaction`);
  }
});

test('identity evidence validation is tenant-, subject- and purpose-scoped inside the KYC transaction', () => {
  assert.match(service, /async function assertOwnedIdentityDocument\(\{ tenantId, documentReference, participantId, session \}\)/);
  assert.match(service, /subjectId: String\(participantId\)/);
  assert.match(service, /purpose: IDENTITY_PURPOSE/);
  assert.match(service, /deletedAt: null/);
  assert.match(service, /if \(session\) query = query\.session\(session\)/);
  assert.match(functionBody(service, 'submitIdentityCredential'), /assertOwnedIdentityDocument\([\s\S]*?session,[\s\S]*?\)/);
});

test('insurer-specific consent grant and withdrawal commit consent state and audit together', () => {
  for (const name of ['grantMyInsuranceEnrolmentConsent', 'withdrawMyInsuranceEnrolmentConsent']) {
    const body = functionBody(service, name);
    assert.match(body, /withAuditTransaction\(async\s*\(session\)\s*=>/s, `${name} must execute in a MongoDB transaction`);
    assert.match(body, /writeAudit\([\s\S]*?session\)/, `${name} must append its audit event in the same transaction`);
  }
  const grantBody = functionBody(service, 'grantMyInsuranceEnrolmentConsent');
  assert.match(grantBody, /grantConsent\([\s\S]*?session\s*\}\)/);
  assert.match(grantBody, /Tenant\.findOne\([\s\S]*?status: 'ACTIVE'[\s\S]*?\.session\(session\)/);
  assert.match(grantBody, /InsuranceInstitutionProfile\.findOne\([\s\S]*?\.session\(session\)/);
  assert.doesNotMatch(grantBody, /Promise\.all/ , 'MongoDB transaction operations sharing one session must remain sequential');
  assert.match(grantBody, /assertLicenceOperational\(currentInsurerProfile/);
  assert.match(grantBody, /INSURANCE_CONSENT_RECIPIENT_CHANGED/);
  assert.match(functionBody(service, 'withdrawMyInsuranceEnrolmentConsent'), /withdrawConsent\([\s\S]*?session\s*\}\)/);
});

test('the canonical consent service and repository propagate optional MongoDB sessions', () => {
  assert.match(consentService, /session: context\.session \|\| null/);
  assert.match(consentService, /session: trusted\.session/);
  assert.match(consentService, /trusted\.session \? \{ session: trusted\.session \} : \{\}/);
  assert.match(consentRepository, /findActive\([\s\S]*?session = null/);
  assert.match(consentRepository, /session \? query\.session\(session\) : query/);
  assert.match(consentRepository, /\(\[payload\], options\)/);
  assert.match(consentRepository, /\.\.\.\(session \? \{ session \} : \{\}\)/);
});
