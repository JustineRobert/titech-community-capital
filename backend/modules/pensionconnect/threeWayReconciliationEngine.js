/**
 * TITech PensionConnect — deterministic three-source evidence comparison.
 *
 * This module is deliberately pure: it does not connect to Zamara, a bank,
 * MongoDB, the TITech ledger or a pension member account. Its inputs must be
 * loaded through the existing tenant, consent and evidence authorities. It
 * emits explainable evidence comparisons only; it never posts or mutates funds.
 */

const BANK_SETTLED_STATES = new Set(['BANK_POSTED', 'SETTLED', 'VERIFIED']);
const ALLOCATION_CONFIRMED_STATES = new Set(['ADMINISTRATOR_CONFIRMED', 'POSTED']);
const BANK_UNCERTAIN_STATES = new Set(['UNKNOWN', 'PENDING', 'ACCEPTED', 'PROVIDER_ACCEPTED']);
const HASH_PATTERN = /^[a-f0-9]{64}$/i;

export class PensionConnectValidationError extends Error {
  constructor(code, message, details = undefined) {
    super(message);
    this.name = 'PensionConnectValidationError';
    this.code = code;
    this.statusCode = 400;
    if (details !== undefined) this.details = details;
  }
}

function requiredText(value, field) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new PensionConnectValidationError('PENSIONCONNECT_FIELD_REQUIRED', `${field} is required.`, { field });
  }
  return value.trim();
}

function amount(value, field) {
  const valid = (typeof value === 'string' && /^\d+$/.test(value.trim())) ||
    (typeof value === 'number' && Number.isSafeInteger(value));
  if (!valid) {
    throw new PensionConnectValidationError('PENSIONCONNECT_AMOUNT_INVALID', `${field} must be a non-negative integer amount in the source currency's minor units.`, { field });
  }
  const parsed = BigInt(value);
  if (parsed < 0n) {
    throw new PensionConnectValidationError('PENSIONCONNECT_AMOUNT_INVALID', `${field} cannot be negative.`, { field });
  }
  return parsed;
}

function sum(values) {
  return values.reduce((total, value) => total + value, 0n);
}

function textAmount(value) {
  return value.toString(10);
}

function sameScope(row, context, fields) {
  return fields.every((field) => String(row?.[field] ?? '') === String(context?.[field] ?? ''));
}

function assertUnique(values, field, code) {
  const seen = new Set();
  for (const value of values) {
    const normalized = requiredText(value, field);
    if (seen.has(normalized)) {
      throw new PensionConnectValidationError(code, `Duplicate ${field} detected; duplicate evidence cannot be counted.`, { field });
    }
    seen.add(normalized);
  }
}

function assertActiveConsent(consent, context, asOf) {
  if (!consent || consent.status !== 'ACTIVE' || consent.revokedAt) {
    throw new PensionConnectValidationError('PENSIONCONNECT_CONSENT_NOT_ACTIVE', 'A current, non-revoked PensionConnect data-exchange consent is required.');
  }
  if (consent.purpose !== 'PENSION_RECONCILIATION' ||
      String(consent.tenantId) !== String(context.tenantId) ||
      String(consent.schemeId) !== String(context.schemeId)) {
    throw new PensionConnectValidationError('PENSIONCONNECT_CONSENT_SCOPE_MISMATCH', 'Consent does not cover this tenant, scheme and reconciliation purpose.');
  }
  if (consent.validFrom && new Date(consent.validFrom).getTime() > asOf.getTime()) {
    throw new PensionConnectValidationError('PENSIONCONNECT_CONSENT_NOT_YET_VALID', 'The data-exchange consent is not yet effective.');
  }
  if (consent.expiresAt && new Date(consent.expiresAt).getTime() <= asOf.getTime()) {
    throw new PensionConnectValidationError('PENSIONCONNECT_CONSENT_EXPIRED', 'The data-exchange consent has expired.');
  }
}

function validateSchedule(schedule, context) {
  if (!schedule || !Array.isArray(schedule.lines) || schedule.lines.length === 0) {
    throw new PensionConnectValidationError('PENSIONCONNECT_SCHEDULE_REQUIRED', 'A non-empty employer contribution schedule is required.');
  }
  requiredText(schedule.sourceRef, 'schedule.sourceRef');
  if (!HASH_PATTERN.test(requiredText(schedule.sourceHash, 'schedule.sourceHash'))) {
    throw new PensionConnectValidationError('PENSIONCONNECT_SOURCE_HASH_INVALID', 'The employer schedule must carry a SHA-256 source hash.');
  }
  const lines = schedule.lines.map((line, index) => {
    if (!sameScope(line, context, ['tenantId', 'employerId', 'schemeId', 'contributionPeriod', 'currency', 'paymentBatchRef'])) {
      throw new PensionConnectValidationError('PENSIONCONNECT_SCHEDULE_SCOPE_MISMATCH', 'An employer schedule line falls outside the selected tenant/employer/scheme/period/currency/batch scope.', { line: index });
    }
    const memberRef = requiredText(line.memberRef, `schedule.lines[${index}].memberRef`);
    const employee = amount(line.employeeAmount, `schedule.lines[${index}].employeeAmount`);
    const employer = amount(line.employerAmount, `schedule.lines[${index}].employerAmount`);
    const voluntary = amount(line.voluntaryAmount, `schedule.lines[${index}].voluntaryAmount`);
    return Object.freeze({ memberRef, expected: employee + employer + voluntary });
  });
  assertUnique(lines.map((line) => line.memberRef), 'schedule member reference', 'PENSIONCONNECT_DUPLICATE_MEMBER_REFERENCE');
  return lines;
}

function validateBankEvidence(rows, context) {
  if (!Array.isArray(rows)) {
    throw new PensionConnectValidationError('PENSIONCONNECT_BANK_EVIDENCE_INVALID', 'Bank evidence must be an array.');
  }
  assertUnique(rows.map((row) => row?.transactionRef), 'bank transaction reference', 'PENSIONCONNECT_DUPLICATE_BANK_REFERENCE');
  return rows.map((row, index) => {
    const transactionRef = requiredText(row?.transactionRef, `bankEvidence[${index}].transactionRef`);
    const sourceRef = requiredText(row?.sourceRef, `bankEvidence[${index}].sourceRef`);
    const sourceHash = requiredText(row?.sourceHash, `bankEvidence[${index}].sourceHash`);
    if (!HASH_PATTERN.test(sourceHash)) {
      throw new PensionConnectValidationError('PENSIONCONNECT_SOURCE_HASH_INVALID', 'Bank evidence must carry a SHA-256 source hash.', { index });
    }
    const rowContext = ['tenantId', 'employerId', 'schemeId', 'contributionPeriod'];
    if (!sameScope(row, context, rowContext)) {
      throw new PensionConnectValidationError('PENSIONCONNECT_BANK_SCOPE_MISMATCH', 'Bank evidence does not belong to the selected tenant/employer/scheme/period.', { index });
    }
    const paymentBatchRef = requiredText(row.paymentBatchRef, `bankEvidence[${index}].paymentBatchRef`);
    if (paymentBatchRef !== context.paymentBatchRef) {
      throw new PensionConnectValidationError('PENSIONCONNECT_BANK_BATCH_MISMATCH', 'Bank evidence payment batch reference does not match the employer schedule.', { index });
    }
    const currency = requiredText(row.currency, `bankEvidence[${index}].currency`).toUpperCase();
    const parsedAmount = amount(row.amount, `bankEvidence[${index}].amount`);
    const status = requiredText(row.status, `bankEvidence[${index}].status`).toUpperCase();
    return Object.freeze({ transactionRef, sourceRef, sourceHash: sourceHash.toLowerCase(), currency, amount: parsedAmount, status, reversalOfRef: row.reversalOfRef || null });
  });
}

function validateAllocations(rows, context) {
  if (!Array.isArray(rows)) {
    throw new PensionConnectValidationError('PENSIONCONNECT_ALLOCATIONS_INVALID', 'Pension administrator allocations must be an array.');
  }
  assertUnique(rows.map((row) => row?.allocationRef), 'allocation reference', 'PENSIONCONNECT_DUPLICATE_ALLOCATION_REFERENCE');
  return rows.map((row, index) => {
    const allocationRef = requiredText(row?.allocationRef, `allocations[${index}].allocationRef`);
    const sourceRef = requiredText(row?.sourceRef, `allocations[${index}].sourceRef`);
    const sourceHash = requiredText(row?.sourceHash, `allocations[${index}].sourceHash`);
    if (!HASH_PATTERN.test(sourceHash)) {
      throw new PensionConnectValidationError('PENSIONCONNECT_SOURCE_HASH_INVALID', 'Pension allocation evidence must carry a SHA-256 source hash.', { index });
    }
    if (!sameScope(row, context, ['tenantId', 'employerId', 'schemeId', 'contributionPeriod'])) {
      throw new PensionConnectValidationError('PENSIONCONNECT_ALLOCATION_SCOPE_MISMATCH', 'Pension allocation does not belong to the selected tenant/employer/scheme/period.', { index });
    }
    const paymentBatchRef = requiredText(row.paymentBatchRef, `allocations[${index}].paymentBatchRef`);
    if (paymentBatchRef !== context.paymentBatchRef) {
      throw new PensionConnectValidationError('PENSIONCONNECT_ALLOCATION_BATCH_MISMATCH', 'Pension allocation batch reference does not match the employer schedule.', { index });
    }
    return Object.freeze({
      allocationRef,
      sourceRef,
      sourceHash: sourceHash.toLowerCase(),
      memberRef: requiredText(row.memberRef, `allocations[${index}].memberRef`),
      currency: requiredText(row.currency, `allocations[${index}].currency`).toUpperCase(),
      amount: amount(row.amount, `allocations[${index}].amount`),
      status: requiredText(row.status, `allocations[${index}].status`).toUpperCase(),
    });
  });
}

/**
 * Reconcile an employer schedule, verified bank evidence and pension
 * administrator allocation records for exactly one tenant/employer/scheme/
 * contribution-period/payment-batch scope.
 *
 * Amounts are represented as integer strings at the API boundary. BigInt is
 * used for all calculation. The caller must supply source hashes and an
 * already-authorised consent record from TITech's canonical consent service.
 */
export function reconcilePensionContributionBatch({
  context,
  consent,
  employerSchedule,
  bankEvidence,
  pensionAllocations,
  asOf = new Date(),
} = {}) {
  const normalizedContext = {
    tenantId: requiredText(context?.tenantId, 'context.tenantId'),
    employerId: requiredText(context?.employerId, 'context.employerId'),
    schemeId: requiredText(context?.schemeId, 'context.schemeId'),
    contributionPeriod: requiredText(context?.contributionPeriod, 'context.contributionPeriod'),
    currency: requiredText(context?.currency, 'context.currency').toUpperCase(),
    paymentBatchRef: requiredText(context?.paymentBatchRef, 'context.paymentBatchRef'),
  };
  const effectiveDate = asOf instanceof Date ? asOf : new Date(asOf);
  if (Number.isNaN(effectiveDate.getTime())) {
    throw new PensionConnectValidationError('PENSIONCONNECT_AS_OF_INVALID', 'The reconciliation as-of date is invalid.');
  }
  assertActiveConsent(consent, normalizedContext, effectiveDate);

  const scheduleLines = validateSchedule(employerSchedule, normalizedContext);
  const bankRows = validateBankEvidence(bankEvidence, normalizedContext);
  const allocationRows = validateAllocations(pensionAllocations, normalizedContext);
  const memberRefs = new Set(scheduleLines.map((line) => line.memberRef));
  const exceptions = [];

  const reversedReferences = new Set(bankRows
    .filter((row) => row.status === 'REVERSED' && row.reversalOfRef)
    .map((row) => String(row.reversalOfRef)));

  const memberAllocated = new Map(scheduleLines.map((line) => [line.memberRef, 0n]));
  let allocatedTotal = 0n;
  for (const row of allocationRows) {
    if (!memberRefs.has(row.memberRef)) {
      exceptions.push({ code: 'UNKNOWN_MEMBER_ALLOCATION', allocationRef: row.allocationRef });
      continue;
    }
    if (row.currency !== normalizedContext.currency) {
      exceptions.push({ code: 'CURRENCY_MISMATCH', source: 'PENSION_ADMINISTRATOR', allocationRef: row.allocationRef });
      continue;
    }
    if (ALLOCATION_CONFIRMED_STATES.has(row.status)) {
      memberAllocated.set(row.memberRef, memberAllocated.get(row.memberRef) + row.amount);
      allocatedTotal += row.amount;
    } else {
      exceptions.push({ code: row.status === 'UNKNOWN' ? 'SOURCE_STATUS_UNKNOWN' : 'ALLOCATION_NOT_CONFIRMED', allocationRef: row.allocationRef });
    }
  }

  let bankReceived = 0n;
  let bankCurrencyMismatch = false;
  for (const row of bankRows) {
    if (row.status === 'REVERSED') {
      exceptions.push({ code: 'REVERSED_PAYMENT', transactionRef: row.transactionRef, reversalOfRef: row.reversalOfRef || null });
      continue;
    }
    if (reversedReferences.has(row.transactionRef)) {
      exceptions.push({ code: 'REVERSED_PAYMENT', transactionRef: row.transactionRef });
      continue;
    }
    if (row.currency !== normalizedContext.currency) {
      bankCurrencyMismatch = true;
      exceptions.push({ code: 'CURRENCY_MISMATCH', source: 'BANK', transactionRef: row.transactionRef });
      continue;
    }
    if (BANK_SETTLED_STATES.has(row.status)) {
      bankReceived += row.amount;
    } else if (BANK_UNCERTAIN_STATES.has(row.status)) {
      exceptions.push({ code: row.status === 'UNKNOWN' ? 'UNKNOWN_OUTCOME' : 'PAYMENT_NOT_SETTLED', transactionRef: row.transactionRef, observedStatus: row.status });
    } else if (row.status === 'RETURNED') {
      exceptions.push({ code: 'RETURNED_PAYMENT', transactionRef: row.transactionRef });
    } else {
      exceptions.push({ code: 'BANK_STATUS_UNRECOGNIZED', transactionRef: row.transactionRef });
    }
  }

  const expectedTotal = sum(scheduleLines.map((line) => line.expected));
  const memberResults = scheduleLines.map((line) => {
    const allocated = memberAllocated.get(line.memberRef) || 0n;
    let status = 'EXACT_MATCH';
    if (allocated < line.expected) status = allocated === 0n ? 'NOT_ALLOCATED' : 'PARTIAL_ALLOCATION';
    if (allocated > line.expected) status = 'OVER_ALLOCATION';
    if (status !== 'EXACT_MATCH') {
      exceptions.push({
        code: status === 'OVER_ALLOCATION' ? 'MEMBER_OVER_ALLOCATION' : status === 'NOT_ALLOCATED' ? 'MEMBER_NOT_ALLOCATED' : 'PARTIAL_ALLOCATION',
        memberRef: line.memberRef,
        expectedAmount: textAmount(line.expected),
        allocatedAmount: textAmount(allocated),
        differenceAmount: textAmount(line.expected > allocated ? line.expected - allocated : allocated - line.expected),
      });
    }
    return Object.freeze({
      memberRef: line.memberRef,
      expectedAmount: textAmount(line.expected),
      administratorAllocatedAmount: textAmount(allocated),
      status,
    });
  });

  const outstanding = expectedTotal > bankReceived ? expectedTotal - bankReceived : 0n;
  const bankOverpayment = bankReceived > expectedTotal ? bankReceived - expectedTotal : 0n;
  const unallocated = bankReceived > allocatedTotal ? bankReceived - allocatedTotal : 0n;
  const allocatedBeyondBank = allocatedTotal > bankReceived ? allocatedTotal - bankReceived : 0n;
  if (bankEvidence.length === 0) exceptions.push({ code: 'MISSING_BANK_EVIDENCE' });
  if (bankReceived === 0n && bankRows.some((row) => row.status === 'UNKNOWN')) exceptions.push({ code: 'UNKNOWN_OUTCOME' });
  if (allocationRows.length === 0) exceptions.push({ code: 'MISSING_ALLOCATION_EVIDENCE' });
  if (unallocated > 0n) exceptions.push({ code: 'UNALLOCATED_FUNDS', amount: textAmount(unallocated) });
  if (allocatedBeyondBank > 0n) exceptions.push({ code: 'ALLOCATION_EXCEEDS_VERIFIED_BANK_RECEIPT', amount: textAmount(allocatedBeyondBank) });
  if (outstanding > 0n) exceptions.push({ code: 'OUTSTANDING_EMPLOYER_CONTRIBUTION', amount: textAmount(outstanding) });
  if (bankOverpayment > 0n) exceptions.push({ code: 'BANK_OVERPAYMENT', amount: textAmount(bankOverpayment) });

  const memberMismatch = memberResults.some((member) => member.status !== 'EXACT_MATCH');
  const hasUnknownOutcome = exceptions.some((item) => item.code === 'UNKNOWN_OUTCOME');
  const hasCurrencyMismatch = bankCurrencyMismatch || exceptions.some((item) => item.code === 'CURRENCY_MISMATCH');
  let status = 'RECONCILED';
  if (hasUnknownOutcome) status = 'UNKNOWN_OUTCOME';
  else if (hasCurrencyMismatch) status = 'CURRENCY_MISMATCH';
  else if (bankOverpayment > 0n) status = 'OVERPAID';
  else if (outstanding > 0n) status = 'UNDERPAID';
  else if (allocatedBeyondBank > 0n) status = 'ALLOCATION_EXCEEDS_BANK';
  else if (unallocated > 0n && allocatedTotal === 0n) status = 'UNALLOCATED';
  else if (unallocated > 0n) status = 'PARTIALLY_ALLOCATED';
  else if (memberMismatch) status = 'MEMBER_MISMATCH';
  else if (exceptions.some((item) => item.code === 'REVERSED_PAYMENT')) status = 'REVERSED_PAYMENT';
  else if (exceptions.length > 0) status = 'REVIEW_REQUIRED';

  const sourceEvidence = Object.freeze({
    employerSchedule: Object.freeze({ sourceRef: employerSchedule.sourceRef, sourceHash: employerSchedule.sourceHash.toLowerCase() }),
    bankEvidenceReferences: Object.freeze(bankRows.map((row) => Object.freeze({
      sourceRef: row.sourceRef,
      sourceHash: row.sourceHash,
      transactionRef: row.transactionRef,
    }))),
    pensionAllocationReferences: Object.freeze(allocationRows.map((row) => Object.freeze({
      sourceRef: row.sourceRef,
      sourceHash: row.sourceHash,
      allocationRef: row.allocationRef,
    }))),
  });

  return Object.freeze({
    status,
    decision: 'EVIDENCE_COMPARISON_ONLY',
    productionConnection: 'NOT_CONNECTED',
    ledgerPosting: 'NOT_PERFORMED',
    pensionWriteback: 'NOT_PERFORMED',
    scope: Object.freeze(normalizedContext),
    amounts: Object.freeze({
      expectedEmployerContribution: textAmount(expectedTotal),
      verifiedBankReceipt: textAmount(bankReceived),
      administratorConfirmedAllocation: textAmount(allocatedTotal),
      outstandingEmployerContribution: textAmount(outstanding),
      unallocatedVerifiedReceipt: textAmount(unallocated),
      bankOverpayment: textAmount(bankOverpayment),
      allocationBeyondVerifiedReceipt: textAmount(allocatedBeyondBank),
    }),
    memberResults: Object.freeze(memberResults),
    exceptions: Object.freeze(exceptions.map((item) => Object.freeze(item))),
    sourceEvidence,
    generatedAt: effectiveDate.toISOString(),
  });
}

export default Object.freeze({ reconcilePensionContributionBatch, PensionConnectValidationError });
