import test from 'node:test';
import assert from 'node:assert/strict';
import { getBillingRuntimeConfig, assertBillingCapability } from '../../../../commercial/config/billingRuntime.js';
import { BillingDomainError, minorAmountToMajorDecimal } from '../../../../commercial/services/billing/billingDomain.utils.js';
import { BillingPlanService } from '../../../../commercial/services/saas/billingPlan.service.js';
import { SubscriptionService, SUBSCRIPTION_TRANSITIONS } from '../../../../commercial/services/saas/subscription.service.js';
import { BillingInvoiceService, calculateInvoiceTotals } from '../../../../commercial/services/billing/billingInvoice.service.js';
import { SaaSBillingService } from '../../../../commercial/services/billing/saasBilling.service.js';
import { RevenueEntryService } from '../../../../commercial/services/transactionRevenue/revenueEntry.service.js';
import { RevenueReversalService } from '../../../../commercial/services/transactionRevenue/revenueReversal.service.js';
import { RevenueSettlementService } from '../../../../commercial/services/transactionRevenue/settlement.service.js';

const fixedClock = () => new Date('2026-11-29T12:00:00.000Z');
const activeSession = () => ({ inTransaction: () => true });
const auditLog = () => [];
const testAudit = (rows) => async (event) => { rows.push(event); };
const validPlan = {
  _id: 'plan-1', code: 'STARTER', version: 3, status: 'ACTIVE', isActive: true,
  billingInterval: 'MONTHLY', currency: 'UGX', priceMinor: '250000',
  includedEntitlements: { MEMBERS: { enabled: true, limit: '250', unit: 'members' } },
  trialPolicy: { eligible: false },
};

test('production defaults keep write lifecycle, live collection, automation and ledger posting disabled', () => {
  const runtime = getBillingRuntimeConfig({ NODE_ENV: 'production' });
  for (const key of [
    'lifecycleEnabled', 'planManagementEnabled', 'invoiceDraftsEnabled', 'invoiceIssuanceEnabled',
    'paymentInitiationEnabled', 'sandboxPaymentsEnabled', 'livePaymentCollectionEnabled',
    'settlementProcessingEnabled', 'refundInitiationEnabled', 'automatedCollectionsEnabled',
    'billingLedgerPostingEnabled', 'notificationDeliveryEnabled',
  ]) assert.equal(runtime[key], false, `${key} must default to false`);
  assert.equal(runtime.productionApproved, false);
  assert.throws(() => assertBillingCapability(runtime, 'invoiceIssuanceEnabled'), (error) => error.code === 'BILLING_CAPABILITY_DISABLED');
});

test('environment flags accept explicit booleans and fail closed on malformed values', () => {
  assert.equal(getBillingRuntimeConfig({ TITECH_BILLING_LIFECYCLE_ENABLED: 'true' }).lifecycleEnabled, true);
  assert.equal(getBillingRuntimeConfig({ TITECH_BILLING_LIVE_COLLECTION_ENABLED: 'enabled' }).livePaymentCollectionEnabled, false);
  assert.equal(getBillingRuntimeConfig({ TITECH_BILLING_LEDGER_POSTING_ENABLED: 'enabled' }).billingLedgerPostingEnabled, false);
});

test('live money movement cannot be enabled by environment flags without the independent production approval gate', () => {
  const runtime = getBillingRuntimeConfig({
    TITECH_BILLING_LIVE_COLLECTION_ENABLED: 'true',
    TITECH_BILLING_SETTLEMENT_PROCESSING_ENABLED: 'true',
    TITECH_BILLING_REFUND_INITIATION_ENABLED: 'true',
    TITECH_BILLING_AUTOMATED_COLLECTIONS_ENABLED: 'true',
    TITECH_BILLING_LEDGER_POSTING_ENABLED: 'true',
  });
  for (const key of ['livePaymentCollectionEnabled', 'settlementProcessingEnabled', 'refundInitiationEnabled', 'automatedCollectionsEnabled', 'billingLedgerPostingEnabled']) {
    assert.equal(runtime[key], true, `${key} reflects an explicit request but is still approval-gated`);
    assert.throws(() => assertBillingCapability(runtime, key), (error) => error.code === 'BILLING_PRODUCTION_APPROVAL_REQUIRED');
  }
  assert.equal(runtime.productionApproved, false);
});

test('money primitives reject JS numbers and preserve exact currency minor precision', () => {
  assert.throws(() => minorAmountToMajorDecimal(100, 'UGX'), (error) => error.code === 'BILLING_AMOUNT_TYPE_INVALID');
  assert.equal(minorAmountToMajorDecimal('123456', 'UGX'), '123456');
  assert.equal(minorAmountToMajorDecimal('123456', 'USD'), '1234.56');
  assert.throws(() => minorAmountToMajorDecimal('100', 'ABC'), (error) => error.code === 'BILLING_CURRENCY_SCALE_UNCONFIGURED');
});

test('plan version creation stores a draft snapshot and activation requires distinct maker/checker', async () => {
  const rows = auditLog();
  const created = [];
  const repository = {
    findLatestPlanVersion: async () => ({ version: 4 }),
    createPlan: async (record) => { created.push(record); return { ...record, _id: 'plan-new' }; },
    findPlanById: async () => ({ _id: 'plan-new', status: 'DRAFT', createdBy: 'maker-1' }),
    activatePlan: async (_id, approval) => ({ _id, status: 'ACTIVE', ...approval }),
  };
  const service = new BillingPlanService({ repository, runtime: { planManagementEnabled: true }, audit: testAudit(rows), clock: fixedClock });
  const draft = await service.createDraft({ code: 'starter', name: 'Starter', tier: 'STARTER', billingInterval: 'MONTHLY', currency: 'UGX', priceMinor: '10000', includedEntitlements: { USERS: true } }, { actorId: 'maker-1', session: activeSession() });
  assert.equal(draft.version, 5);
  assert.equal(draft.status, 'DRAFT');
  assert.equal(draft.isActive, false);
  await assert.rejects(service.approveAndActivate({ planId: 'plan-new', reason: 'Review' }, { actorId: 'maker-1', session: activeSession() }), (error) => error.code === 'BILLING_MAKER_CHECKER_VIOLATION');
  const active = await service.approveAndActivate({ planId: 'plan-new', reason: 'Approved by independent checker' }, { actorId: 'checker-2', session: activeSession() });
  assert.equal(active.status, 'ACTIVE');
  assert.equal(rows.length, 2);
  assert.equal(created[0].priceMinor, '10000');
});

test('subscription state machine allows only explicit transitions and scopes every operation to JWT tenant', async () => {
  const rows = auditLog();
  let current = { _id: 'sub-1', tenantId: 'tenant-1', status: 'ACTIVE' };
  const repository = {
    findActivePlanById: async () => validPlan,
    createSubscription: async (record) => ({ ...record, _id: 'sub-created' }),
    findSubscription: async (tenantId, id) => (tenantId === 'tenant-1' && id === 'sub-1' ? current : null),
    transitionSubscription: async (tenantId, id, expected, update) => {
      if (tenantId !== 'tenant-1' || id !== 'sub-1' || current.status !== expected) return null;
      current = { ...current, ...update.$set, stateHistory: [...(current.stateHistory || []), ...(update.$push?.stateHistory ? [update.$push.stateHistory] : [])] };
      return current;
    },
  };
  const service = new SubscriptionService({ repository, runtime: { lifecycleEnabled: true }, audit: testAudit(rows), clock: fixedClock });
  const created = await service.create({ planId: 'plan-1', billingAccountId: 'acct-1', idempotencyKey: 'sub-onboard-1' }, { tenantId: 'tenant-1', actorId: 'admin-1', billingAccountId: 'acct-1', session: activeSession() });
  assert.equal(created.tenantId, 'tenant-1');
  assert.equal(created.unitAmount, '250000');
  assert.equal(created.status, 'PENDING');
  const suspended = await service.transition({ subscriptionId: 'sub-1', toStatus: 'SUSPENDED', reason: 'Approved policy trigger' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() });
  assert.equal(suspended.status, 'SUSPENDED');
  await assert.rejects(service.transition({ subscriptionId: 'sub-1', toStatus: 'TRIALING', reason: 'invalid' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() }), (error) => error.code === 'BILLING_SUBSCRIPTION_TRANSITION_INVALID');
  await assert.rejects(service.transition({ subscriptionId: 'sub-1', toStatus: 'ACTIVE', reason: 'wrong tenant' }, { tenantId: 'tenant-2', actorId: 'admin-2', session: activeSession() }), (error) => error.code === 'BILLING_SUBSCRIPTION_NOT_FOUND');
  assert.deepEqual(SUBSCRIPTION_TRANSITIONS.CANCELLED, []);
  assert.equal(rows.length, 2);
});

test('subscription creation returns an existing matching idempotency record and rejects key reuse for altered terms', async () => {
  const existing = { _id: 'sub-existing', tenantId: 'tenant-1', billingAccountId: 'acct-1', planId: 'plan-1', status: 'ACTIVE' };
  const service = new SubscriptionService({
    repository: {
      findSubscriptionByIdempotencyKey: async () => existing,
      findActivePlanById: async () => { throw new Error('An idempotent retry must not create or reprice the subscription.'); },
      createSubscription: async () => { throw new Error('An idempotent retry must not create a duplicate.'); },
    },
    runtime: { lifecycleEnabled: true }, audit: testAudit([]), clock: fixedClock,
  });
  const returned = await service.create({ planId: 'plan-1', idempotencyKey: 'same-request' }, { tenantId: 'tenant-1', actorId: 'admin-1', billingAccountId: 'acct-1', session: activeSession() });
  assert.equal(returned._id, 'sub-existing');
  await assert.rejects(service.create({ planId: 'plan-other', idempotencyKey: 'same-request' }, { tenantId: 'tenant-1', actorId: 'admin-1', billingAccountId: 'acct-1', session: activeSession() }), (error) => error.code === 'BILLING_SUBSCRIPTION_IDEMPOTENCY_CONFLICT');
});

test('invoice totals use integer arithmetic, enforce currency consistency and reject unapproved floating amounts', () => {
  const totals = calculateInvoiceTotals({
    lineItems: [
      { lineType: 'SUBSCRIPTION', description: 'Institution subscription', quantity: 2, unitAmountMinor: '10001', currency: 'UGX', taxTreatment: 'PENDING_REVIEW' },
      { lineType: 'USAGE', description: 'Additional usage', quantity: 1, unitAmountMinor: '999', currency: 'UGX', taxTreatment: 'PENDING_REVIEW' },
    ],
    discountMinor: '1000',
    taxSnapshot: { status: 'PENDING_REVIEW', policyId: null, amountMinor: '0' },
  });
  assert.equal(totals.subtotalMinor, '21001');
  assert.equal(totals.discountMinor, '1000');
  assert.equal(totals.totalMinor, '20001');
  assert.throws(() => calculateInvoiceTotals({ lineItems: [{ description: 'bad', quantity: 1, unitAmountMinor: 1, currency: 'UGX' }] }), (error) => error.code === 'BILLING_AMOUNT_TYPE_INVALID');
  assert.throws(() => calculateInvoiceTotals({ lineItems: [{ description: 'one', quantity: 1, unitAmountMinor: '1', currency: 'UGX' }, { description: 'two', quantity: 1, unitAmountMinor: '2', currency: 'USD' }] }), (error) => error.code === 'BILLING_INVOICE_CURRENCY_MISMATCH');
  assert.throws(() => calculateInvoiceTotals({ lineItems: [{ description: 'one', quantity: 1, unitAmountMinor: '1', currency: 'UGX', lineType: 'TAX' }] }), (error) => error.code === 'BILLING_INVOICE_LINE_TYPE_INVALID');
  assert.throws(() => calculateInvoiceTotals({ lineItems: [{ description: 'zero quantity', quantity: 0, unitAmountMinor: '1', currency: 'UGX' }] }), (error) => error.code === 'BILLING_INVOICE_QUANTITY_INVALID');
  assert.throws(() => calculateInvoiceTotals({ lineItems: [{ description: 'overflow', quantity: Number.MAX_SAFE_INTEGER, unitAmountMinor: '999999999999999999999999999999', currency: 'UGX' }] }), (error) => error.code === 'BILLING_INVOICE_LINE_OVERFLOW');
});

test('invoice issue is disabled by default and requires an approved tax policy and immutable snapshot hash', async () => {
  const rows = auditLog();
  const invoice = {
    _id: 'inv-1', tenantId: 'tenant-1', status: 'DRAFT', periodKey: '2026-11', currency: 'UGX',
    subtotalMinor: '1000', discountMinor: '0', taxMinor: '0', totalMinor: '1000',
    lineItemsSnapshot: [{ description: 'Plan', quantity: 1, unitAmountMinor: '1000' }],
    pricingSnapshot: { code: 'STARTER', version: 1 }, taxSnapshot: { status: 'APPROVED', policyId: 'UG-NONE-APPROVED', amountMinor: '0' },
  };
  const repository = {
    findInvoice: async () => invoice,
    allocateInvoiceNumber: async () => 'TIT-2026-000001',
    issueInvoice: async (_tenant, _id, issued) => ({ ...invoice, status: 'OPEN', ...issued }),
  };
  const disabled = new BillingInvoiceService({ repository, runtime: { lifecycleEnabled: false, invoiceIssuanceEnabled: false }, audit: testAudit(rows), clock: fixedClock });
  await assert.rejects(disabled.issue({ invoiceId: 'inv-1', reason: 'issue' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() }), (error) => error.code === 'BILLING_CAPABILITY_DISABLED');
  const enabled = new BillingInvoiceService({ repository, runtime: { lifecycleEnabled: true, invoiceIssuanceEnabled: true }, audit: testAudit(rows), clock: fixedClock });
  const issued = await enabled.issue({ invoiceId: 'inv-1', reason: 'Approved for controlled test' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() });
  assert.equal(issued.invoiceNumber, 'TIT-2026-000001');
  assert.match(issued.snapshotHash, /^[a-f0-9]{64}$/);
  assert.equal(rows.length, 1);
});

test('invoice drafts ignore browser financial values and require server-resolved pricing and tax evidence', async () => {
  const rows = auditLog();
  let saved;
  const service = new BillingInvoiceService({
    repository: {
      findInvoiceByIdempotencyKey: async () => null,
      findInvoiceByGenerationKey: async () => null,
      createInvoiceDraft: async (invoice, lines) => { saved = { invoice, lines }; return { ...invoice, _id: 'inv-draft' }; },
    },
    invoiceDraftResolver: async ({ tenantId, billingAccountId }) => ({
      tenantId, billingAccountId, subscriptionId: 'sub-trusted', periodStart: '2026-11-01', periodEnd: '2026-12-01',
      dueDate: '2026-12-15', periodKey: '2026-11',
      lineItems: [{ lineType: 'SUBSCRIPTION', description: 'Monthly plan', quantity: 1, unitAmountMinor: '125000', currency: 'UGX' }],
      pricingSnapshot: { approvedPlanVersion: 2 },
    }),
    runtime: { invoiceDraftsEnabled: true }, audit: testAudit(rows), clock: fixedClock,
  });
  const draft = await service.createDraft({
    tenantId: 'untrusted-tenant-override', billingAccountId: 'acct-1', idempotencyKey: 'invoice-once',
    lineItems: [{ lineType: 'ONE_TIME', description: 'Browser-supplied fake', quantity: 1, unitAmountMinor: '999999', currency: 'UGX' }],
    taxSnapshot: { status: 'APPROVED', policyId: 'BROWSER-APPROVED', amountMinor: '0' },
  }, { tenantId: 'tenant-trusted', actorId: 'billing-admin', billingAccountId: 'acct-1', session: activeSession() });
  assert.equal(draft.invoice._id, 'inv-draft');
  assert.equal(draft.idempotent, false);
  assert.equal(saved.invoice.tenantId, 'tenant-trusted');
  assert.equal(saved.invoice.totalMinor, '125000');
  assert.equal(saved.invoice.taxSnapshot.status, 'PENDING_REVIEW');
  assert.equal(saved.invoice.billingAccountId, 'acct-1');
  assert.equal(saved.lines[0].description, 'Monthly plan');
  await assert.rejects(service.createDraft({ billingAccountId: 'another-account', idempotencyKey: 'different-key' }, { tenantId: 'tenant-trusted', actorId: 'billing-admin', billingAccountId: 'acct-1', session: activeSession() }), (error) => error.code === 'BILLING_ACCOUNT_OVERRIDE_REJECTED');
  assert.equal(rows.length, 1);
});

test('SaaS billing façade requires server tenant and account context and never treats onboarding as a payment', async () => {
  let received;
  const service = new SaaSBillingService({
    planService: {},
    subscriptionService: { create: async (input, context) => { received = { input, context }; return { _id: 'sub-1', status: 'PENDING' }; } },
    invoiceService: {},
    runtime: { lifecycleEnabled: true, invoiceDraftsEnabled: true },
  });
  await assert.rejects(service.onboardInstitution({ planId: 'plan-1', billingAccountId: 'attacker-account' }, { tenantId: 'tenant-1', actorId: 'actor-1', billingAccountId: 'trusted-account' }), (error) => error.code === 'BILLING_ACCOUNT_OVERRIDE_REJECTED');
  const result = await service.onboardInstitution({ planId: 'plan-1', billingAccountId: 'trusted-account', idempotencyKey: 'new-subscription' }, { tenantId: 'tenant-1', actorId: 'actor-1', billingAccountId: 'trusted-account' });
  assert.equal(received.context.tenantId, 'tenant-1');
  assert.equal(received.context.billingAccountId, 'trusted-account');
  assert.equal(result.subscription.status, 'PENDING');
  assert.equal(result.invoice, null);
  assert.equal(result.payment, null);
});

test('revenue entry is derived idempotently from a real fee assessment and is not cash or ledger posting', async () => {
  const rows = auditLog();
  let saved;
  const repository = {
    findByAssessment: async () => null,
    create: async (record) => { saved = record; return { ...record, _id: 'rev-1' }; },
  };
  const service = new RevenueEntryService({ repository, audit: testAudit(rows), clock: fixedClock });
  const result = await service.recordAssessment({ assessment: {
    _id: 'fee-1', tenantId: 'tenant-1', sourceEventId: 'event-1', sourceModule: 'payments', serviceId: 'reconciliation', payerId: 'institution-1', feeMinor: '400', currency: 'UGX', pricingSnapshot: { rule: 'approved-v1' },
  }, actorId: 'system-billing' }, { session: activeSession() });
  assert.equal(result.entry.status, 'ASSESSED');
  assert.equal(saved.amountMinor, '400');
  assert.equal(saved.status, 'ASSESSED');
  assert.equal(rows.length, 1);
});

test('commercial revenue reversal refuses to proceed without a session and canonical financial-core function', async () => {
  const rows = auditLog();
  let mutated = false;
  const service = new RevenueReversalService({
    repository: { findById: async () => ({ _id: 'rev-1', status: 'ASSESSED' }), transition: async () => { mutated = true; } },
    audit: testAudit(rows), clock: fixedClock,
  });
  await assert.rejects(service.reverse({ revenueEntryId: 'rev-1', amountMinor: '100', reason: 'Correction', idempotencyKey: 'rev-1' }, { tenantId: 'tenant-1', actorId: 'checker-1' }), (error) => error.code === 'BILLING_TRANSACTION_REQUIRED');
  await assert.rejects(service.reverse({ revenueEntryId: 'rev-1', amountMinor: '100', reason: 'Correction', idempotencyKey: 'rev-1' }, { tenantId: 'tenant-1', actorId: 'checker-1', session: {} }), (error) => error.code === 'BILLING_TRANSACTION_REQUIRED');
  await assert.rejects(service.reverse({ revenueEntryId: 'rev-1', amountMinor: '100', reason: 'Correction', idempotencyKey: 'rev-1' }, { tenantId: 'tenant-1', actorId: 'checker-1', session: activeSession() }), (error) => error.code === 'BILLING_FINANCIAL_CORE_NOT_CONFIGURED');
  assert.equal(mutated, false);
  assert.equal(rows.length, 0);
});

test('settlement evidence requires transactional scope and an independent verifier', async () => {
  const rows = auditLog();
  let writes = 0;
  const deps = {
    revenueEntries: { findById: async () => ({ _id: 'rev-1', tenantId: 'tenant-1', currency: 'UGX' }), claimSettlementAmount: async () => ({ _id: 'rev-1' }), appendEvidence: async () => { writes += 1; } },
    settlements: { findByIdempotencyKey: async () => null, create: async (record) => { writes += 1; return { ...record, _id: 'settle-1' }; } },
    audit: testAudit(rows), clock: fixedClock,
  };
  const missingVerifier = new RevenueSettlementService(deps);
  await assert.rejects(missingVerifier.recordVerifiedEvidence({ revenueEntryId: 'rev-1', idempotencyKey: 'settle-1', amountMinor: '200', currency: 'UGX', sourceReference: 'bank-line-1', evidenceType: 'BANK_STATEMENT' }, { tenantId: 'tenant-1', actorId: 'finance-1' }), (error) => error.code === 'BILLING_TRANSACTION_REQUIRED');
  const service = new RevenueSettlementService({ ...deps, evidenceVerifier: async () => ({ verified: true, digest: 'a'.repeat(64), reason: 'Statement matched and checked.' }) });
  const result = await service.recordVerifiedEvidence({ revenueEntryId: 'rev-1', idempotencyKey: 'settle-2', amountMinor: '200', currency: 'UGX', sourceReference: 'bank-line-1', evidenceType: 'BANK_STATEMENT' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() });
  assert.equal(result.settlement.status, 'VERIFIED');
  assert.equal(writes, 2);
  assert.equal(rows.length, 1);
  const capped = new RevenueSettlementService({
    ...deps,
    revenueEntries: { ...deps.revenueEntries, claimSettlementAmount: async () => null },
    evidenceVerifier: async () => ({ verified: true, digest: 'b'.repeat(64), reason: 'Evidence checked.' }),
  });
  await assert.rejects(capped.recordVerifiedEvidence({ revenueEntryId: 'rev-1', idempotencyKey: 'settle-over', amountMinor: '999999', currency: 'UGX', sourceReference: 'bank-line-2', evidenceType: 'BANK_STATEMENT' }, { tenantId: 'tenant-1', actorId: 'finance-1', session: activeSession() }), (error) => error.code === 'COMMERCIAL_SETTLEMENT_EXCEEDS_ASSESSED_AMOUNT');
});
