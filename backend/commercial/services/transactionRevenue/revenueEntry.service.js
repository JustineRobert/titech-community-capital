import {
  BillingDomainError, normalizeCurrency, normalizeMinorAmount,
  recordBillingAudit, requireText, requireTransactionSession,
} from '../billing/billingDomain.utils.js';

/**
 * Creates an auditable commercial assessment record from a real FeeAssessment.
 * This is NOT cash, settlement, recognized accounting revenue or a ledger entry.
 */
export class RevenueEntryService {
  constructor({ repository, audit, clock = () => new Date() } = {}) {
    if (!repository) throw new TypeError('RevenueEntryService requires RevenueEntryRepository.');
    this.repository = repository;
    this.audit = audit;
    this.clock = clock;
  }

  async recordAssessment({ assessment, sourceModule, actorId, correlationId = null } = {}, { session = null } = {}) {
    if (!assessment?._id || !assessment.tenantId || !assessment.sourceEventId) throw new BillingDomainError('COMMERCIAL_FEE_ASSESSMENT_INVALID', 'A persisted tenant-scoped fee assessment is required.');
    const actor = requireText(actorId, 'actorId', 128);
    requireTransactionSession({ session });
    const existing = await this.repository.findByAssessment(assessment.tenantId, assessment._id, { session });
    if (existing) return Object.freeze({ entry: existing, idempotent: true });
    const record = {
      tenantId: String(assessment.tenantId),
      feeAssessmentId: String(assessment._id),
      sourceEventId: requireText(assessment.sourceEventId, 'sourceEventId'),
      sourceModule: requireText(sourceModule || assessment.sourceModule, 'sourceModule', 100),
      serviceId: requireText(assessment.serviceId, 'serviceId', 100),
      payerId: requireText(assessment.payerId, 'payerId', 128),
      amountMinor: normalizeMinorAmount(String(assessment.feeMinor), { field: 'assessment.feeMinor' }),
      currency: normalizeCurrency(assessment.currency),
      pricingSnapshot: assessment.pricingSnapshot,
      status: 'ASSESSED',
      settlementEvidenceIds: [],
      reversalEvidenceIds: [],
      audit: [{ event: 'ASSESSMENT_RECORDED', actorId: actor, reason: 'Derived from a persisted FeeAssessment; not an accounting posting.', occurredAt: this.clock(), correlationId }],
    };
    let entry;
    try {
      entry = await this.repository.create(record, { session });
    } catch (error) {
      if (error?.code === 11000) {
        const raced = await this.repository.findByAssessment(assessment.tenantId, assessment._id, { session });
        if (raced) return Object.freeze({ entry: raced, idempotent: true });
      }
      throw error;
    }
    await recordBillingAudit(this.audit, { action: 'COMMERCIAL_REVENUE_ASSESSMENT_RECORDED', actorId: actor, tenantId: record.tenantId, resourceType: 'RevenueEntry', resourceId: String(entry._id), newState: 'ASSESSED', reason: 'Recorded commercial assessment only; no cash or ledger effect.', correlationId, occurredAt: this.clock() }, { session });
    return Object.freeze({ entry, idempotent: false });
  }
}

export default RevenueEntryService;
