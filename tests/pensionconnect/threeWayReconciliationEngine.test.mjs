import test from 'node:test';
import assert from 'node:assert/strict';
import {
  reconcilePensionContributionBatch,
  PensionConnectValidationError,
} from '../../backend/modules/pensionconnect/threeWayReconciliationEngine.js';

const context = Object.freeze({
  tenantId: 'tenant-test-01', employerId: 'employer-test-01', schemeId: 'scheme-test-01',
  contributionPeriod: '2026-11', currency: 'UGX', paymentBatchRef: 'PAYROLL-2026-11-01',
});
const consent = Object.freeze({
  tenantId: context.tenantId, schemeId: context.schemeId, purpose: 'PENSION_RECONCILIATION',
  status: 'ACTIVE', revokedAt: null, validFrom: '2026-01-01T00:00:00.000Z', expiresAt: '2027-01-01T00:00:00.000Z',
});
const members = [
  { memberRef: 'TEST-001', employeeAmount: '100000', employerAmount: '150000', voluntaryAmount: '0' },
  { memberRef: 'TEST-002', employeeAmount: '80000', employerAmount: '120000', voluntaryAmount: '0' },
  { memberRef: 'TEST-003', employeeAmount: '120000', employerAmount: '180000', voluntaryAmount: '0' },
];
const schedule = () => ({
  sourceRef: 'PAYROLL-FILE-001', sourceHash: 'a'.repeat(64),
  lines: members.map((line) => ({ ...context, ...line })),
});
const bank = (rows = [{ transactionRef: 'BANK-TXN-001', amount: '750000', status: 'BANK_POSTED' }]) => rows.map((row) => ({
  ...context, sourceRef: 'BANK-STATEMENT-001', sourceHash: 'b'.repeat(64),
  transactionRef: row.transactionRef, amount: row.amount, status: row.status,
  currency: row.currency || context.currency, reversalOfRef: row.reversalOfRef || null,
}));
const allocations = (rows = [
  { allocationRef: 'ALLOC-001', memberRef: 'TEST-001', amount: '250000' },
  { allocationRef: 'ALLOC-002', memberRef: 'TEST-002', amount: '200000' },
  { allocationRef: 'ALLOC-003', memberRef: 'TEST-003', amount: '300000' },
]) => rows.map((row) => ({
  ...context, sourceRef: 'PENSION-ALLOCATION-REPORT-001', sourceHash: 'c'.repeat(64),
  ...row, status: row.status || 'ADMINISTRATOR_CONFIRMED',
}));
const run = (overrides = {}) => reconcilePensionContributionBatch({
  context, consent, employerSchedule: schedule(), bankEvidence: bank(), pensionAllocations: allocations(),
  asOf: new Date('2026-12-05T09:00:00.000Z'), ...overrides,
});

function expectCode(fn, code) {
  assert.throws(fn, (error) => error instanceof PensionConnectValidationError && error.code === code);
}

test('A — fully reconciles exact payroll, verified bank receipt and member allocations', () => {
  const result = run();
  assert.equal(result.status, 'RECONCILED');
  assert.equal(result.amounts.expectedEmployerContribution, '750000');
  assert.equal(result.amounts.verifiedBankReceipt, '750000');
  assert.equal(result.amounts.administratorConfirmedAllocation, '750000');
  assert.equal(result.exceptions.length, 0);
});

test('B — identifies partial pension allocation and unallocated receipt', () => {
  const result = run({ pensionAllocations: allocations([
    { allocationRef: 'ALLOC-001', memberRef: 'TEST-001', amount: '250000' },
    { allocationRef: 'ALLOC-002', memberRef: 'TEST-002', amount: '200000' },
    { allocationRef: 'ALLOC-003', memberRef: 'TEST-003', amount: '100000' },
  ]) });
  assert.equal(result.status, 'PARTIALLY_ALLOCATED');
  assert.equal(result.amounts.unallocatedVerifiedReceipt, '200000');
});

test('C — identifies underpayment without changing payroll expectations', () => {
  const result = run({ bankEvidence: bank([{ transactionRef: 'BANK-UNDER', amount: '700000', status: 'BANK_POSTED' }]), pensionAllocations: allocations([
    { allocationRef: 'ALLOC-001', memberRef: 'TEST-001', amount: '250000' },
    { allocationRef: 'ALLOC-002', memberRef: 'TEST-002', amount: '200000' },
    { allocationRef: 'ALLOC-003', memberRef: 'TEST-003', amount: '250000' },
  ]) });
  assert.equal(result.status, 'UNDERPAID');
  assert.equal(result.amounts.outstandingEmployerContribution, '50000');
});

test('D — treats a verified bank receipt without allocation as unallocated', () => {
  const result = run({ pensionAllocations: [] });
  assert.equal(result.status, 'UNALLOCATED');
  assert.equal(result.amounts.unallocatedVerifiedReceipt, '750000');
});

test('E — catches member-level mismatch even when aggregate totals are equal', () => {
  const result = run({ pensionAllocations: allocations([
    { allocationRef: 'ALLOC-001', memberRef: 'TEST-001', amount: '200000' },
    { allocationRef: 'ALLOC-002', memberRef: 'TEST-002', amount: '250000' },
    { allocationRef: 'ALLOC-003', memberRef: 'TEST-003', amount: '300000' },
  ]) });
  assert.equal(result.amounts.administratorConfirmedAllocation, '750000');
  assert.equal(result.status, 'MEMBER_MISMATCH');
  assert.ok(result.memberResults.some((item) => item.status === 'PARTIAL_ALLOCATION'));
  assert.ok(result.memberResults.some((item) => item.status === 'OVER_ALLOCATION'));
});

test('F — rejects duplicate bank transaction references before double counting', () => {
  expectCode(() => run({ bankEvidence: bank([
    { transactionRef: 'BANK-DUP', amount: '750000', status: 'BANK_POSTED' },
    { transactionRef: 'BANK-DUP', amount: '750000', status: 'BANK_POSTED' },
  ]) }), 'PENSIONCONNECT_DUPLICATE_BANK_REFERENCE');
});

test('G — rejects duplicate administrator allocation references', () => {
  expectCode(() => run({ pensionAllocations: allocations([
    { allocationRef: 'ALLOC-DUP', memberRef: 'TEST-001', amount: '250000' },
    { allocationRef: 'ALLOC-DUP', memberRef: 'TEST-002', amount: '200000' },
  ]) }), 'PENSIONCONNECT_DUPLICATE_ALLOCATION_REFERENCE');
});

test('H — preserves reversal evidence and excludes reversed receipt from settled total', () => {
  const result = run({ bankEvidence: bank([
    { transactionRef: 'BANK-ORIGINAL', amount: '750000', status: 'BANK_POSTED' },
    { transactionRef: 'BANK-REVERSAL', amount: '750000', status: 'REVERSED', reversalOfRef: 'BANK-ORIGINAL' },
  ]) });
  assert.equal(result.amounts.verifiedBankReceipt, '0');
  assert.ok(result.exceptions.some((item) => item.code === 'REVERSED_PAYMENT'));
});

test('I — supports multiple verified bank remittances funding one batch', () => {
  const result = run({ bankEvidence: bank([
    { transactionRef: 'BANK-SPLIT-1', amount: '300000', status: 'BANK_POSTED' },
    { transactionRef: 'BANK-SPLIT-2', amount: '450000', status: 'SETTLED' },
  ]) });
  assert.equal(result.status, 'RECONCILED');
  assert.equal(result.amounts.verifiedBankReceipt, '750000');
});

test('J — supports one aggregate bank remittance for multiple member allocations', () => {
  const result = run();
  assert.equal(result.memberResults.length, 3);
  assert.equal(result.amounts.verifiedBankReceipt, '750000');
  assert.equal(result.status, 'RECONCILED');
});

test('K — keeps an uncertain bank outcome UNKNOWN and does not count provider acceptance as settlement', () => {
  const result = run({ bankEvidence: bank([
    { transactionRef: 'BANK-UNKNOWN', amount: '750000', status: 'UNKNOWN' },
  ]), pensionAllocations: [] });
  assert.equal(result.status, 'UNKNOWN_OUTCOME');
  assert.equal(result.amounts.verifiedBankReceipt, '0');
  const accepted = run({ bankEvidence: bank([
    { transactionRef: 'PROVIDER-ACK', amount: '750000', status: 'PROVIDER_ACCEPTED' },
  ]), pensionAllocations: [] });
  assert.equal(accepted.amounts.verifiedBankReceipt, '0');
  assert.ok(accepted.exceptions.some((item) => item.code === 'PAYMENT_NOT_SETTLED'));
});

test('L — rejects cross-tenant bank evidence', () => {
  const bad = bank();
  bad[0].tenantId = 'another-tenant';
  expectCode(() => run({ bankEvidence: bad }), 'PENSIONCONNECT_BANK_SCOPE_MISMATCH');
});

test('M — blocks import comparison after consent revocation', () => {
  expectCode(() => run({ consent: { ...consent, status: 'REVOKED', revokedAt: '2026-12-04T10:00:00.000Z' } }), 'PENSIONCONNECT_CONSENT_NOT_ACTIVE');
});

test('N — reports currency mismatch and never converts foreign currency implicitly', () => {
  const result = run({ bankEvidence: bank([{ transactionRef: 'BANK-EUR', amount: '750000', status: 'BANK_POSTED', currency: 'EUR' }]) });
  assert.equal(result.status, 'CURRENCY_MISMATCH');
  assert.equal(result.amounts.verifiedBankReceipt, '0');
  assert.ok(result.exceptions.some((item) => item.code === 'CURRENCY_MISMATCH'));
});

test('O — rejects source rows from a different contribution period', () => {
  const bad = allocations();
  bad[0].contributionPeriod = '2026-10';
  expectCode(() => run({ pensionAllocations: bad }), 'PENSIONCONNECT_ALLOCATION_SCOPE_MISMATCH');
});

test('P — rejects decimal/floating-point amounts rather than rounding financial inputs', () => {
  const bad = bank([{ transactionRef: 'BANK-FLOAT', amount: 750000.25, status: 'BANK_POSTED' }]);
  expectCode(() => run({ bankEvidence: bad }), 'PENSIONCONNECT_AMOUNT_INVALID');
});

test('Q — reconciliation is deterministic and explicitly does not post to the TITech ledger or pension system', () => {
  const first = run();
  const second = run();
  assert.deepEqual(first, second);
  assert.equal(first.decision, 'EVIDENCE_COMPARISON_ONLY');
  assert.equal(first.ledgerPosting, 'NOT_PERFORMED');
  assert.equal(first.pensionWriteback, 'NOT_PERFORMED');
  assert.equal(first.productionConnection, 'NOT_CONNECTED');
});
