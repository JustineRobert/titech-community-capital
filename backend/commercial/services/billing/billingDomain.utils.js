/** Shared fail-closed primitives for the commercial SaaS billing domain. */

export class BillingDomainError extends Error {
  constructor(code, message, { statusCode = 400, details = undefined } = {}) {
    super(message);
    this.name = 'BillingDomainError';
    this.code = code;
    this.statusCode = statusCode;
    if (details !== undefined) this.details = details;
  }
}

export function requireText(value, field, maxLength = 255) {
  const normalized = typeof value === 'string' ? value.trim() : '';
  if (!normalized || normalized.length > maxLength) {
    throw new BillingDomainError('BILLING_VALIDATION_ERROR', `${field} is required and must not exceed ${maxLength} characters.`, { details: { field } });
  }
  return normalized;
}

export function normalizeCurrency(value) {
  const currency = requireText(value, 'currency', 3).toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new BillingDomainError('BILLING_CURRENCY_INVALID', 'Currency must be a three-letter ISO-style code.');
  }
  return currency;
}

/** Monetary values are integer minor-unit strings; JS number inputs are rejected. */
export function normalizeMinorAmount(value, { field = 'amountMinor', allowZero = true } = {}) {
  if (typeof value !== 'string' && typeof value !== 'bigint') {
    throw new BillingDomainError('BILLING_AMOUNT_TYPE_INVALID', `${field} must be supplied as an integer minor-unit string.`);
  }
  const normalized = String(value);
  if (!/^(0|[1-9]\d{0,29})$/.test(normalized)) {
    throw new BillingDomainError('BILLING_AMOUNT_INVALID', `${field} must be a non-negative integer minor-unit amount.`);
  }
  if (!allowZero && normalized === '0') {
    throw new BillingDomainError('BILLING_AMOUNT_MUST_BE_POSITIVE', `${field} must be greater than zero.`);
  }
  return normalized;
}

export function addMinorAmounts(values) {
  return values.reduce((total, value) => total + BigInt(normalizeMinorAmount(value)), 0n).toString();
}

export function subtractMinorAmounts(left, right) {
  const result = BigInt(normalizeMinorAmount(left)) - BigInt(normalizeMinorAmount(right));
  if (result < 0n) throw new BillingDomainError('BILLING_AMOUNT_UNDERFLOW', 'The requested operation exceeds the available minor-unit balance.');
  return result.toString();
}

export function requireActor(context = {}) {
  return requireText(context.actorId, 'actorId', 128);
}

export function requireTenant(context = {}) {
  return requireText(context.tenantId, 'authenticated tenantId', 128);
}

export function requireTransactionSession(context = {}) {
  const session = context.session;
  if (!session || typeof session.inTransaction !== 'function' || session.inTransaction() !== true) {
    throw new BillingDomainError('BILLING_TRANSACTION_REQUIRED', 'This billing mutation requires an active MongoDB transaction session.', { statusCode: 503 });
  }
  return session;
}

export async function recordBillingAudit(audit, event, { session = null } = {}) {
  if (typeof audit !== 'function') {
    throw new BillingDomainError('BILLING_AUDIT_UNAVAILABLE', 'A durable billing audit writer is required before this mutation can proceed.', { statusCode: 503 });
  }
  await audit(Object.freeze({ ...event, occurredAt: event.occurredAt || new Date() }), { session });
}

export function assertDate(value, field) {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new BillingDomainError('BILLING_DATE_INVALID', `${field} must be a valid date.`, { details: { field } });
  }
  return date;
}

export function assertPlainObject(value, field) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value instanceof Date) {
    throw new BillingDomainError('BILLING_OBJECT_INVALID', `${field} must be a plain object.`);
  }
  return structuredClone(value);
}


const CURRENCY_MINOR_UNITS = Object.freeze({ UGX: 0, RWF: 0, TZS: 0, KES: 2, USD: 2, NGN: 2, ZAR: 2 });

/** Convert integer minor units to an exact decimal string for legacy display fields. */
export function minorAmountToMajorDecimal(value, currencyValue) {
  const amount = BigInt(normalizeMinorAmount(value));
  const currency = normalizeCurrency(currencyValue);
  const scale = CURRENCY_MINOR_UNITS[currency];
  if (scale === undefined) {
    throw new BillingDomainError('BILLING_CURRENCY_SCALE_UNCONFIGURED', `Minor-unit precision for ${currency} has not been approved.`);
  }
  if (scale === 0) return amount.toString();
  const digits = amount.toString().padStart(scale + 1, '0');
  const whole = digits.slice(0, -scale);
  const fraction = digits.slice(-scale);
  return `${whole}.${fraction}`;
}
