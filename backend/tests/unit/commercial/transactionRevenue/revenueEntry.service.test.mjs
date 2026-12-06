import test from 'node:test';
import assert from 'node:assert/strict';
import { RevenueEntryService } from '../../../../commercial/services/transactionRevenue/revenueEntry.service.js';

const session = Object.freeze({ inTransaction: () => true });
const assessment = Object.freeze({
  _id: 'assessment-001',
  tenantId: 'tenant-001',
  sourceEventId: 'usage-001',
  sourceModule: 'reconciliation',
  serviceId: 'reconciliation.monthly',
  payerId: 'institution-001',
  feeMinor: '2500',
  currency: 'UGX',
  pricingSnapshot: Object.freeze({ feeRuleId: 'rule-001', version: 3 }),
});

function createHarness(overrides = {}) {
  const entries = new Map();
  const auditEvents = [];
  let createCalls = 0;
  const repository = {
    async findByAssessment(tenantId, assessmentId) {
      return entries.get(`${tenantId}:${assessmentId}`) ?? null;
    },
    async create(record) {
      createCalls += 1;
      if (overrides.createError) throw overrides.createError;
      const entry = { ...record, _id: `revenue-${createCalls}` };
      entries.set(`${record.tenantId}:${record.feeAssessmentId}`, entry);
      return entry;
    },
    ...overrides.repository,
  };
  const audit = async (event) => {
    if (overrides.auditError) throw overrides.auditError;
    auditEvents.push(event);
  };
  return {
    service: new RevenueEntryService({ repository, audit, clock: () => new Date('2026-12-06T00:00:00.000Z') }),
    entries,
    auditEvents,
    getCreateCalls: () => createCalls,
  };
}

test('records an assessed commercial fee as an auditable non-ledger revenue entry', async () => {
  const harness = createHarness();
  const result = await harness.service.recordAssessment(
    { assessment, sourceModule: 'reconciliation', actorId: 'billing-worker', correlationId: 'corr-001' },
    { session },
  );

  assert.equal(result.idempotent, false);
  assert.equal(result.entry.amountMinor, '2500');
  assert.equal(result.entry.currency, 'UGX');
  assert.equal(result.entry.status, 'ASSESSED');
  assert.deepEqual(result.entry.settlementEvidenceIds, []);
  assert.deepEqual(result.entry.reversalEvidenceIds, []);
  assert.equal(harness.auditEvents.length, 1);
  assert.equal(harness.auditEvents[0].action, 'COMMERCIAL_REVENUE_ASSESSMENT_RECORDED');
  assert.match(harness.auditEvents[0].reason, /no cash or ledger effect/i);
});

test('replays return the existing tenant-scoped entry without duplicate writes or audits', async () => {
  const harness = createHarness();
  const input = { assessment, actorId: 'billing-worker' };
  const first = await harness.service.recordAssessment(input, { session });
  const replay = await harness.service.recordAssessment(input, { session });

  assert.equal(replay.idempotent, true);
  assert.equal(replay.entry._id, first.entry._id);
  assert.equal(harness.getCreateCalls(), 1);
  assert.equal(harness.auditEvents.length, 1);
});

test('requires an active MongoDB transaction before changing commercial records', async () => {
  const harness = createHarness();
  await assert.rejects(
    harness.service.recordAssessment({ assessment, actorId: 'billing-worker' }),
    /active MongoDB transaction session/i,
  );
  assert.equal(harness.getCreateCalls(), 0);
  assert.equal(harness.auditEvents.length, 0);
});

test('rejects malformed minor-unit amounts and missing required assessment evidence', async () => {
  const harness = createHarness();
  await assert.rejects(
    harness.service.recordAssessment({ assessment: { ...assessment, feeMinor: '25.00' }, actorId: 'billing-worker' }, { session }),
    /integer minor-unit amount/i,
  );
  await assert.rejects(
    harness.service.recordAssessment({ assessment: { ...assessment, tenantId: null }, actorId: 'billing-worker' }, { session }),
    /persisted tenant-scoped fee assessment/i,
  );
  assert.equal(harness.getCreateCalls(), 0);
});

test('a unique-key race resolves to the already-persisted assessment entry', async () => {
  const existing = { _id: 'revenue-winner', tenantId: assessment.tenantId, feeAssessmentId: assessment._id };
  const duplicateKey = Object.assign(new Error('duplicate key'), { code: 11000 });
  let lookups = 0;
  const harness = createHarness({
    createError: duplicateKey,
    repository: {
      async findByAssessment() {
        lookups += 1;
        return lookups > 1 ? existing : null;
      },
    },
  });
  const result = await harness.service.recordAssessment({ assessment, actorId: 'billing-worker' }, { session });

  assert.equal(result.idempotent, true);
  assert.equal(result.entry._id, 'revenue-winner');
  assert.equal(harness.auditEvents.length, 0);
});
