import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReconciliationQueueFilter, RECONCILIATION_QUEUE_STATUSES } from '../reconciliationQueue.mjs';

const tenantId = 'tenant-a';

test('queue query always remains tenant-scoped and limits records to unresolved evidence states', () => {
  const filter = buildReconciliationQueueFilter({ tenantId });
  assert.equal(filter.tenantId, tenantId);
  assert.deepEqual(filter.reconciliationStatus.$in, RECONCILIATION_QUEUE_STATUSES);
});

test('queue status accepts only explicitly unresolved statuses', () => {
  const filter = buildReconciliationQueueFilter({ tenantId, status: 'potential_duplicate' });
  assert.equal(filter.reconciliationStatus, 'POTENTIAL_DUPLICATE');
  assert.throws(() => buildReconciliationQueueFilter({ tenantId, status: 'RECONCILED' }), {
    code: 'BANKCONNECT_INVALID_RECONCILIATION_STATUS',
  });
});

test('search text is treated as literal text and searches only evidence reference fields', () => {
  const filter = buildReconciliationQueueFilter({ tenantId, search: 'ABC.*123' });
  assert.equal(filter.$or.length, 4);
  assert.equal(filter.$or[0].description.test('Payment ABC.*123 from supplier'), true);
  assert.equal(filter.$or[0].description.test('Payment ABCXYZ123 from supplier'), false);
});

test('search text length is bounded to avoid uncontrolled query expressions', () => {
  assert.throws(() => buildReconciliationQueueFilter({ tenantId, search: 'x'.repeat(121) }), {
    code: 'BANKCONNECT_SEARCH_TOO_LONG',
  });
});

test('date filters use inclusive UTC calendar-day boundaries and validate calendar dates', () => {
  const filter = buildReconciliationQueueFilter({ tenantId, from: '2026-11-01', to: '2026-11-30' });
  assert.equal(filter.bookingDate.$gte.toISOString(), '2026-11-01T00:00:00.000Z');
  assert.equal(filter.bookingDate.$lte.toISOString(), '2026-11-30T23:59:59.999Z');
  assert.throws(() => buildReconciliationQueueFilter({ tenantId, from: '2026-02-30' }), {
    code: 'BANKCONNECT_INVALID_DATE_FILTER',
  });
  assert.throws(() => buildReconciliationQueueFilter({ tenantId, from: '2026-11-20', to: '2026-11-19' }), {
    code: 'BANKCONNECT_INVALID_DATE_RANGE',
  });
});

test('a missing tenant identity fails closed', () => {
  assert.throws(() => buildReconciliationQueueFilter({}), {
    code: 'BANKCONNECT_TENANT_CONTEXT_REQUIRED',
  });
});
