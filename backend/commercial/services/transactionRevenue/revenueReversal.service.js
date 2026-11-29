import { BillingDomainError, normalizeMinorAmount, recordBillingAudit, requireActor, requireTenant, requireText, requireTransactionSession } from '../billing/billingDomain.utils.js';

/**
 * Reversal port for commercial revenue postings. No local ledger mutation is
 * performed; the canonical financial core must be explicitly injected.
 */
export class RevenueReversalService {
  constructor({ repository, financialCore, audit, clock = () => new Date() } = {}) {
    if (!repository) throw new TypeError('RevenueReversalService requires RevenueEntryRepository.');
    this.repository = repository;
    this.financialCore = financialCore;
    this.audit = audit;
    this.clock = clock;
  }

  async reverse({ revenueEntryId, amountMinor, reason, idempotencyKey } = {}, context = {}) {
    const tenantId = requireTenant(context);
    const actorId = requireActor(context);
    const normalizedReason = requireText(reason, 'reason', 1000);
    const amount = normalizeMinorAmount(amountMinor, { field: 'amountMinor', allowZero: false });
    const key = requireText(idempotencyKey, 'idempotencyKey', 255);
    const session = requireTransactionSession(context);
    if (typeof this.financialCore?.reverseCommercialRevenue !== 'function') {
      throw new BillingDomainError('BILLING_FINANCIAL_CORE_NOT_CONFIGURED', 'Canonical financial-core reversal is not configured; no local reversal was performed.', { statusCode: 503 });
    }
    const entry = await this.repository.findById(tenantId, revenueEntryId, { session });
    if (!entry) throw new BillingDomainError('COMMERCIAL_REVENUE_ENTRY_NOT_FOUND', 'Revenue entry was not found in the authenticated tenant.', { statusCode: 404 });
    if (entry.status === 'REVERSED') throw new BillingDomainError('COMMERCIAL_REVENUE_ALREADY_REVERSED', 'Revenue entry has already been reversed.', { statusCode: 409 });
    const result = await this.financialCore.reverseCommercialRevenue({ tenantId, revenueEntry: entry, amountMinor: amount, currency: entry.currency, reason: normalizedReason, idempotencyKey: key, actorId, session });
    if (!result?.financialTransactionId) throw new BillingDomainError('BILLING_FINANCIAL_REFERENCE_MISSING', 'Canonical financial core returned no reversal transaction reference.', { statusCode: 503 });
    const updated = await this.repository.transition(tenantId, revenueEntryId, entry.status, {
      $set: { status: 'REVERSED' },
      $addToSet: { reversalEvidenceIds: String(result.financialTransactionId) },
      $push: { audit: { event: 'CANONICAL_REVERSAL_POSTED', actorId, reason: normalizedReason, occurredAt: this.clock(), correlationId: context.correlationId || null } },
    }, { session });
    if (!updated) throw new BillingDomainError('COMMERCIAL_REVENUE_CONCURRENT_CHANGE', 'Revenue entry changed concurrently after canonical reversal; reconciliation is required.', { statusCode: 409 });
    await recordBillingAudit(this.audit, { action: 'COMMERCIAL_REVENUE_REVERSED', actorId, tenantId, resourceType: 'RevenueEntry', resourceId: String(revenueEntryId), previousState: entry.status, newState: 'REVERSED', reason: normalizedReason, financialTransactionId: result.financialTransactionId, correlationId: context.correlationId || null, occurredAt: this.clock() }, { session });
    return Object.freeze({ entry: updated, financial: result });
  }
}

export default RevenueReversalService;
