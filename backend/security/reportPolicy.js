/**
 * Tenant-safe report request policy for the canonical Reports dashboard.
 * This module deliberately has no Express or database dependencies so the
 * allowlist and tenant-scope rules can be tested independently.
 */

export const REPORT_REQUESTS = Object.freeze({
  portfolio: Object.freeze({
    serviceType: 'executive',
    permission: 'REPORT_PORTFOLIO_VIEW',
  }),
  members: Object.freeze({
    serviceType: 'members',
    permission: 'REPORT_MEMBERS_VIEW',
  }),
  transactions: Object.freeze({
    serviceType: 'transactions',
    permission: 'REPORT_TRANSACTIONS_VIEW',
  }),
  loans: Object.freeze({
    serviceType: 'loans',
    permission: 'REPORT_LOANS_VIEW',
  }),
  savings: Object.freeze({
    serviceType: 'savings',
    permission: 'REPORT_SAVINGS_VIEW',
  }),
  contributions: Object.freeze({
    serviceType: 'contributions',
    permission: 'REPORT_CONTRIBUTIONS_VIEW',
  }),
  risk: Object.freeze({
    serviceType: 'risk',
    permission: 'REPORT_RISK_VIEW',
  }),
  compliance: Object.freeze({
    serviceType: 'compliance',
    permission: 'REPORT_COMPLIANCE_VIEW',
  }),
  fraud: Object.freeze({
    serviceType: 'fraud',
    permission: 'REPORT_FRAUD_VIEW',
  }),
  audit: Object.freeze({
    serviceType: 'audit',
    permission: 'REPORT_AUDIT_VIEW',
  }),
});

export function resolveReportRequest(value) {
  const requestedType = String(value ?? 'portfolio').trim().toLowerCase();
  const config = REPORT_REQUESTS[requestedType];
  if (!config) return null;
  return Object.freeze({
    requestedType,
    serviceType: config.serviceType,
    permission: config.permission,
  });
}

/**
 * Build both identifiers required by the existing mixed legacy schemas:
 * ObjectId-backed models use tenantObjectId; the few string-backed legacy
 * models use the stable tenant key. Both values originate from the resolved
 * Tenant document, never from request query/body/header input.
 */
export function createReportTenantScope(tenant) {
  const tenantObjectId = String(tenant?._id ?? '').trim();
  const tenantKey = String(tenant?.tenantId ?? tenant?.slug ?? '').trim().toLowerCase();
  if (!/^[a-f\d]{24}$/i.test(tenantObjectId) || !tenantKey || tenantKey.length > 100) {
    return null;
  }
  return Object.freeze({ tenantObjectId, tenantKey });
}

export function validateReportDateRange(from, to, now = new Date()) {
  const parse = (value) => {
    if (value === undefined || value === null || value === '') return null;
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? NaN : parsed;
  };

  const start = parse(from);
  const end = parse(to);
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return { valid: false, reason: 'Dates must use valid YYYY-MM-DD calendar dates.' };
  }
  const resolvedStart = start || new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const resolvedEnd = end ? new Date(end.getTime() + 24 * 60 * 60 * 1000 - 1) : now;
  if (resolvedStart > resolvedEnd) {
    return { valid: false, reason: 'The report start date cannot be later than its end date.' };
  }
  const maxRangeMs = 3660 * 24 * 60 * 60 * 1000;
  if (resolvedEnd.getTime() - resolvedStart.getTime() > maxRangeMs) {
    return { valid: false, reason: 'The requested report date range exceeds the 10-year limit.' };
  }
  return { valid: true, from: resolvedStart, to: resolvedEnd };
}
