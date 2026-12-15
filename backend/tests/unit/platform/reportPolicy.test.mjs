import test from 'node:test';
import assert from 'node:assert/strict';
import { getPermissionsForRoles } from '../../../security/rbacPolicy.js';
import {
  REPORT_REQUESTS,
  createReportTenantScope,
  resolveReportRequest,
  validateReportDateRange,
} from '../../../security/reportPolicy.js';

test('the dashboard report allowlist maps only to canonical report service types', () => {
  assert.equal(resolveReportRequest('portfolio').serviceType, 'executive');
  assert.equal(resolveReportRequest('compliance').serviceType, 'compliance');
  assert.equal(resolveReportRequest('transactions').permission, 'REPORT_TRANSACTIONS_VIEW');
  assert.equal(resolveReportRequest('unrestricted-query'), null);
  assert.ok(!Object.hasOwn(REPORT_REQUESTS, 'financial'));
  assert.ok(getPermissionsForRoles(['tenant_admin']).includes('REPORT_COMPLIANCE_VIEW'));
  assert.ok(getPermissionsForRoles(['finance_officer']).includes('REPORT_TRANSACTIONS_VIEW'));
  assert.ok(!getPermissionsForRoles(['finance_officer']).includes('REPORT_COMPLIANCE_VIEW'));
});

test('report tenant scope requires a trusted Tenant document with both identifiers', () => {
  assert.deepEqual(
    createReportTenantScope({ _id: '64b000000000000000000001', tenantId: 'sacco-east' }),
    { tenantObjectId: '64b000000000000000000001', tenantKey: 'sacco-east' },
  );
  assert.equal(createReportTenantScope({ tenantId: 'sacco-east' }), null);
  assert.equal(createReportTenantScope({ _id: 'not-an-object-id', tenantId: 'sacco-east' }), null);
});

test('report date validation rejects impossible, reversed and excessive ranges', () => {
  const now = new Date('2026-12-16T12:00:00.000Z');
  assert.equal(validateReportDateRange('2026-01-01', '2026-01-31', now).valid, true);
  assert.equal(validateReportDateRange('2026-02-30', '2026-03-01', now).valid, false);
  assert.equal(validateReportDateRange('2026-03-02', '2026-03-01', now).valid, false);
  assert.equal(validateReportDateRange('2010-01-01', '2026-01-01', now).valid, false);
});
