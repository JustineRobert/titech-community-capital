import test from 'node:test';
import assert from 'node:assert/strict';
import { RevenueSettlementService } from '../../../../commercial/services/transactionRevenue/settlement.service.js';

const session = Object.freeze({ inTransaction: () => true });
const context = Object.freeze({ tenantId: 'tenant-001', actorId: 'finance-checker', session, correlationId: 'settlement-corr-001' });
const entry = Object.freeze({ _id: 'revenue-001', tenantId: 'tenant-001', currency: 'UGX', amountMinor: '2500' });
const input = Object.freeze({
  revenueEntryId: 'revenue-001', idempotencyKey: 'settlement:provider-001',
  sourceReference: 'BANK-STMT-ROW-001', evidenceType: 'BANK_STATEMENT',
  amountMinor: '1500', currency: 'UGX', evidence: Object.freeze({ statementId: 'statement-001', row: 4 }),
  reason: 'Matched to authorised bank statement evidence',
});
const digest = 'a'.repeat(64);

function createHarness({ verifierResult = { verified: true, digest, reason: 'Signature and source reference verified' }, existing = null, entryResult = entry, claimedEntry = { ...entry }, appendError = null } = {}) {
  const calls = { verify: [], claim: [], create: [], append: [], audits: [] };
  const settlements = {
    async findByIdempotencyKey(tenantId, key) { return existing && tenantId === existing.tenantId && key === existing.idempotencyKey ? existing : null; },
    async create(record) { calls.create.push(record); return { ...record, _id: 'settlement-001' }; },
  };
  const revenueEntries = {
    async findById(tenantId, id) { return tenantId === entryResult?.tenantId && id === entryResult?._id ? entryResult : null; },
    async claimSettlementAmount(tenantId, id, amountMinor) { calls.claim.push({ tenantId, id, amountMinor }); return claimedEntry; },
    async appendEvidence(tenantId, id, field, evidenceId) { calls.append.push({ tenantId, id, field, evidenceId }); if (appendError) throw appendError; },
  };
  const evidenceVerifier = async (payload) => { calls.verify.push(payload); return verifierResult; };
  const audit = async (event) => { calls.audits.push(event); };
  return {
    service: new RevenueSettlementService({ revenueEntries, settlements, evidenceVerifier, audit, clock: () => new Date('2026-12-06T00:00:00.000Z') }),
    calls,
  };
}

test('persists independently verified settlement evidence without posting to the ledger', async () => {
  const harness = createHarness();
  const result = await harness.service.recordVerifiedEvidence(input, context);

  assert.equal(result.idempotent, false);
  assert.equal(result.settlement.status, 'VERIFIED');
  assert.equal(result.settlement.amountMinor, '1500');
  assert.equal(result.settlement.currency, 'UGX');
  assert.equal(result.settlement.evidenceDigest, digest);
  assert.deepEqual(harness.calls.claim, [{ tenantId: 'tenant-001', id: 'revenue-001', amountMinor: '1500' }]);
  assert.equal(harness.calls.append[0].field, 'settlementEvidenceIds');
  assert.equal(harness.calls.audits[0].action, 'COMMERCIAL_SETTLEMENT_EVIDENCE_VERIFIED');
});

test('idempotent settlement replay returns the existing record without re-verification or mutation', async () => {
  const existing = { _id: 'settlement-existing', tenantId: context.tenantId, idempotencyKey: input.idempotencyKey };
  const harness = createHarness({ existing });
  const result = await harness.service.recordVerifiedEvidence(input, context);

  assert.equal(result.idempotent, true);
  assert.equal(result.settlement._id, 'settlement-existing');
  assert.equal(harness.calls.verify.length, 0);
  assert.equal(harness.calls.claim.length, 0);
  assert.equal(harness.calls.create.length, 0);
});

test('requires an active database transaction before settlement evidence is mutated', async () => {
  const harness = createHarness();
  await assert.rejects(harness.service.recordVerifiedEvidence(input, { ...context, session: null }), /active MongoDB transaction session/i);
  assert.equal(harness.calls.verify.length, 0);
  assert.equal(harness.calls.create.length, 0);
});

test('rejects evidence that is not independently verified or has an invalid digest', async () => {
  const unverified = createHarness({ verifierResult: { verified: false, digest } });
  await assert.rejects(unverified.service.recordVerifiedEvidence(input, context), /could not be independently verified/i);
  assert.equal(unverified.calls.claim.length, 0);

  const malformedDigest = createHarness({ verifierResult: { verified: true, digest: 'not-a-sha256' } });
  await assert.rejects(malformedDigest.service.recordVerifiedEvidence(input, context), /could not be independently verified/i);
  assert.equal(malformedDigest.calls.claim.length, 0);
});

test('rejects missing evidence verifier and currency mismatch before claiming a settlement amount', async () => {
  const harness = createHarness();
  harness.service.evidenceVerifier = null;
  await assert.rejects(harness.service.recordVerifiedEvidence(input, context), /independent settlement evidence verifier is required/i);
  assert.equal(harness.calls.claim.length, 0);

  const mismatch = createHarness();
  await assert.rejects(mismatch.service.recordVerifiedEvidence({ ...input, currency: 'USD' }, context), /currency does not match/i);
  assert.equal(mismatch.calls.verify.length, 0);
  assert.equal(mismatch.calls.claim.length, 0);
});

test('fails closed when the atomic settlement ceiling is unavailable or exceeded', async () => {
  const unavailable = createHarness();
  unavailable.service.revenueEntries.claimSettlementAmount = undefined;
  await assert.rejects(unavailable.service.recordVerifiedEvidence(input, context), /atomic settlement ceiling enforcement is not configured/i);

  const exceeded = createHarness({ claimedEntry: null });
  await assert.rejects(exceeded.service.recordVerifiedEvidence(input, context), /would exceed the remaining assessed commercial amount/i);
  assert.equal(exceeded.calls.create.length, 0);
});

test('rejects zero and non-integer monetary evidence', async () => {
  const harness = createHarness();
  await assert.rejects(harness.service.recordVerifiedEvidence({ ...input, amountMinor: '0' }, context), /greater than zero/i);
  await assert.rejects(harness.service.recordVerifiedEvidence({ ...input, amountMinor: '10.5' }, context), /integer minor-unit amount/i);
  assert.equal(harness.calls.verify.length, 0);
  assert.equal(harness.calls.claim.length, 0);
});

test('rejects evidence when the authenticated tenant cannot resolve the revenue entry', async () => {
  const harness = createHarness();
  await assert.rejects(harness.service.recordVerifiedEvidence(input, { ...context, tenantId: 'tenant-other' }), /not found in the authenticated tenant/i);
  assert.equal(harness.calls.verify.length, 0);
  assert.equal(harness.calls.claim.length, 0);
});
