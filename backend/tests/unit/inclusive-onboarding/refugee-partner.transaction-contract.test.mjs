import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const service = await readFile(new URL('../../../modules/refugee-partners/refugeePartner.service.js', import.meta.url), 'utf8');

const mutations = [
  'submitRefugeeServingOrganisation',
  'reviewRefugeeServingOrganisation',
];

test('refugee partner mutations bind profile persistence and audit writes to one MongoDB transaction', () => {
  assert.match(service, /import mongoose from 'mongoose'/);
  assert.match(service, /const session = await mongoose\.startSession\(\)/);
  assert.match(service, /session\.withTransaction\(/);
  assert.match(service, /await session\.endSession\(\)/);

  for (const name of mutations) {
    const start = service.indexOf(`export async function ${name}(`);
    assert.notEqual(start, -1, `missing mutation ${name}`);
    const nextExport = service.indexOf('\nexport async function ', start + 1);
    const end = nextExport === -1 ? service.length : nextExport;
    const body = service.slice(start, end);
    assert.match(body, /withAuditTransaction\(async\s*\(session\)\s*=>/s, `${name} must use a transaction`);
    assert.match(body, /profile\.save\(\{ session \}\)/, `${name} must persist the profile in the transaction`);
    assert.match(body, /audit\([\s\S]*?session,?\s*\)/, `${name} must include its audit event in the transaction`);
  }
});

test('refugee partner evidence is tenant-scoped and validated in the same transaction as registration', () => {
  const submitStart = service.indexOf('export async function submitRefugeeServingOrganisation(');
  const reviewStart = service.indexOf('export async function reviewRefugeeServingOrganisation(');
  const submitBody = service.slice(submitStart, reviewStart);
  assert.match(submitBody, /tenantId: ctx\.tenantId/);
  assert.match(submitBody, /purpose: 'OTHER_COMPLIANCE_EVIDENCE'/);
  assert.match(submitBody, /deletedAt: null/);
  assert.match(submitBody, /\.session\(session\)/);
  assert.match(submitBody, /REFUGEE_PARTNER_EVIDENCE_INVALID/);
});
