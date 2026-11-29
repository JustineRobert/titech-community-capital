/**
 * Safe, deterministic query construction for the BankConnect evidence queue.
 * This module filters bank-provided evidence only; it does not match or post it.
 */

export const RECONCILIATION_QUEUE_STATUSES = Object.freeze([
  'UNMATCHED',
  'POTENTIAL_DUPLICATE',
  'EXCEPTION',
]);

const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_SEARCH_LENGTH = 120;

function queueError(code, message) {
  const error = new Error(message);
  error.code = code;
  error.statusCode = 400;
  return error;
}

function parseDateOnly(value, field, endOfDay = false) {
  if (value === undefined || value === null || value === '') return null;
  const text = String(value);
  if (!DATE_ONLY_PATTERN.test(text)) {
    throw queueError('BANKCONNECT_INVALID_DATE_FILTER', `${field} must use YYYY-MM-DD format.`);
  }
  const parsed = new Date(`${text}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== text) {
    throw queueError('BANKCONNECT_INVALID_DATE_FILTER', `${field} is not a valid calendar date.`);
  }
  if (endOfDay) parsed.setUTCHours(23, 59, 59, 999);
  return parsed;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildReconciliationQueueFilter({
  tenantId,
  accountId,
  status,
  search,
  from,
  to,
} = {}) {
  if (tenantId === undefined || tenantId === null || String(tenantId).trim() === '') {
    throw queueError('BANKCONNECT_TENANT_CONTEXT_REQUIRED', 'A trusted tenant context is required.');
  }

  const filter = {
    tenantId: String(tenantId),
    reconciliationStatus: { $in: RECONCILIATION_QUEUE_STATUSES },
  };

  if (accountId) filter.bankAccountId = accountId;

  if (status) {
    const normalizedStatus = String(status).trim().toUpperCase();
    if (!RECONCILIATION_QUEUE_STATUSES.includes(normalizedStatus)) {
      throw queueError('BANKCONNECT_INVALID_RECONCILIATION_STATUS', 'The requested reconciliation status is not available in the exception queue.');
    }
    filter.reconciliationStatus = normalizedStatus;
  }

  const normalizedSearch = String(search ?? '').trim();
  if (normalizedSearch.length > MAX_SEARCH_LENGTH) {
    throw queueError('BANKCONNECT_SEARCH_TOO_LONG', `Search text must not exceed ${MAX_SEARCH_LENGTH} characters.`);
  }
  if (normalizedSearch) {
    const expression = new RegExp(escapeRegex(normalizedSearch), 'i');
    filter.$or = [
      { description: expression },
      { transactionReference: expression },
      { externalTransactionId: expression },
      { endToEndReference: expression },
    ];
  }

  const start = parseDateOnly(from, 'from');
  const end = parseDateOnly(to, 'to', true);
  if (start && end && start > end) {
    throw queueError('BANKCONNECT_INVALID_DATE_RANGE', 'The start date must not be after the end date.');
  }
  if (start || end) {
    filter.bookingDate = {};
    if (start) filter.bookingDate.$gte = start;
    if (end) filter.bookingDate.$lte = end;
  }

  return filter;
}
