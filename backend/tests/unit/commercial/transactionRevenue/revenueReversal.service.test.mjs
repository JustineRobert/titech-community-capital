import test from 'node:test';
import assert from 'node:assert/strict';
import { RevenueReversalService } from '../../../../commercial/services/transactionRevenue/revenueReversal.service.js';

const session = Object.freeze({ inTransaction: () => true });
const context = Object.freeze({ tenantId: 'tenant-001', actorId: 'checker-001', session, correlationId: 'corr-reversal-001' });
const baseEntry = Object.freeze({
  _id: 'revenue-001', tenantId: 'tenant-001', status: 'ASSESSED', amountMinor: '2500', currency: 'UGX', reversalEvidenceIds: [],
});

function createHarness({ entry = { ...baseEntry }, financialCore, transitionResult, auditError } = {}) {
  const calls = { financial: [], transitions: [], audits: [] };
  const repository = {
    async findById(tenantId, id) {
      return tenantId === entry?.tenantId && id === entry?._id ? entry : null;
    },
    async transition(tenantId, id, expectedStatus, update, options) {
      calls.transitions.push({ tenantId, id, expectedStatus, update, options });
      if (transitionResult !== undefined) return transitionResult;
      return { ...entry, status: 'REVERSED', reversalEvidenceIds: ['financial-reversal-001'] };
    },
  };
  const core = financialCore ?? {
    async reverseCommercialRevenue(payload) {
      calls.financial.push(payload);
      return { financialTransactionId: 'financial-reversal-001', status: 'POSTED' };
    },
  };
  const audit = async (event) => {
    if (auditError) throw auditError;
    calls.audits.push(event);
  };
  return {
    service: new RevenueReversalService({ repository, financialCore: core, audit, clock: () => new Date('2026-12-06T00:00:00.000Z') }),
    calls,
  };
}

const request = Object.freeze({ revenueEntryId: 'revenue-001', amountMinor: '2500', reason: 'Duplicate commercial assessment', idempotencyKey: 'reverse:revenue-001' });

test('delegates a commercial reversal to the canonical financial core and records its reference', async () => {
  const harness = createHarness();
  const result = await harness.service.reverse(request, context);

  assert.equal(result.entry.status, 'REVERSED');
  assert.equal(result.financial.financialTransactionId, 'financial-reversal-001');
  assert.equal(harness.calls.financial.length, 1);
  assert.equal(harness.calls.financial[0].tenantId, context.tenantId);
  assert.equal(harness.calls.financial[0].amountMinor, '2500');
  assert.equal(harness.calls.financial[0].currency, 'UGX');
  assert.equal(harness.calls.transitions.length, 1);
  assert.equal(harness.calls.transitions[0].expectedStatus, 'ASSESSED');
  assert.equal(harness.calls.audits[0].action, 'COMMERCIAL_REVENUE_REVERSED');
});

test('fails closed without canonical financial-core reversal configuration', async () => {
  const harness = createHarness({ financialCore: null });
  harness.service.financialCore = null;
  await assert.rejects(harness.service.reverse(request, context), /canonical financial-core reversal is not configured/i);
  assert.equal(harness.calls.transitions.length, 0);
});

test('does not allow a tenant to reverse another tenant revenue entry', async () => {
  const harness = createHarness();
  await assert.rejects(harness.service.reverse(request, { ...context, tenantId: 'tenant-OTHER' }), /not found in the authenticated tenant/i);
  assert.equal(harness.calls.financial.length, 0);
});

test('rejects an already reversed entry before calling the financial core', async () => {
  const harness = createHarness({ entry: { ...baseEntry, status: 'REVERSED' } });
  await assert.rejects(harness.service.reverse(request, context), /already been reversed/i);
  assert.equal(harness.calls.financial.length, 0);
});

test('rejects invalid or zero reversal amounts and requires a transaction session', async () => {
  const harness = createHarness();
  await assert.rejects(harness.service.reverse({ ...request, amountMinor: '0' }, context), /greater than zero/i);
  await assert.rejects(harness.service.reverse({ ...request, amountMinor: '2.5' }, context), /integer minor-unit amount/i);
  await assert.rejects(harness.service.reverse(request, { ...context, session: null }), /active MongoDB transaction session/i);
  assert.equal(harness.calls.financial.length, 0);
});

test('reports a concurrent state change after financial posting for reconciliation', async () => {
  const harness = createHarness({ transitionResult: null });
  await assert.rejects(harness.service.reverse(request, context), /changed concurrently.*reconciliation is required/i);
  assert.equal(harness.calls.financial.length, 1);
  assert.equal(harness.calls.audits.length, 0);
});

test('rejects a canonical core response without a financial transaction reference', async () => {
  const harness = createHarness({ financialCore: { async reverseCommercialRevenue() { return { status: 'POSTED' }; } } });
  await assert.rejects(harness.service.reverse(request, context), /no reversal transaction reference/i);
  assert.equal(harness.calls.transitions.length, 0);
});
