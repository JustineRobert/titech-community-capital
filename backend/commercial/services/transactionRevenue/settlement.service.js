import {
  BillingDomainError, normalizeCurrency, normalizeMinorAmount,
  recordBillingAudit, requireActor, requireTenant, requireText, requireTransactionSession,
} from '../billing/billingDomain.utils.js';

/** Persists verified source settlement evidence; it does not post to the ledger. */
export class RevenueSettlementService {
  constructor({ revenueEntries, settlements, evidenceVerifier, audit, clock = () => new Date() } = {}) {
    if (!revenueEntries || !settlements) throw new TypeError('RevenueSettlementService requires revenue entry and settlement repositories.');
    this.revenueEntries = revenueEntries;
    this.settlements = settlements;
    this.evidenceVerifier = evidenceVerifier;
    this.audit = audit;
    this.clock = clock;
  }

  async recordVerifiedEvidence(input = {}, context = {}) {
    const tenantId = requireTenant(context);
    const session = requireTransactionSession(context);
    const actorId = requireActor(context);
    const idempotencyKey = requireText(input.idempotencyKey, 'idempotencyKey', 255);
    const existing = await this.settlements.findByIdempotencyKey(tenantId, idempotencyKey, { session });
    if (existing) return Object.freeze({ settlement: existing, idempotent: true });
    const entry = await this.revenueEntries.findById(tenantId, input.revenueEntryId, { session });
    if (!entry) throw new BillingDomainError('COMMERCIAL_REVENUE_ENTRY_NOT_FOUND', 'Revenue entry was not found in the authenticated tenant.', { statusCode: 404 });
    const amountMinor = normalizeMinorAmount(input.amountMinor, { field: 'amountMinor', allowZero: false });
    const currency = normalizeCurrency(input.currency);
    if (currency !== entry.currency) throw new BillingDomainError('COMMERCIAL_SETTLEMENT_CURRENCY_MISMATCH', 'Settlement evidence currency does not match the revenue entry.');
    if (typeof this.evidenceVerifier !== 'function') throw new BillingDomainError('COMMERCIAL_SETTLEMENT_VERIFIER_UNAVAILABLE', 'An independent settlement evidence verifier is required.', { statusCode: 503 });
    const verification = await this.evidenceVerifier({ evidence: input.evidence, evidenceType: input.evidenceType, sourceReference: input.sourceReference, tenantId, amountMinor, currency });
    if (verification?.verified !== true || !/^[a-f0-9]{64}$/.test(String(verification.digest || ''))) {
      throw new BillingDomainError('COMMERCIAL_SETTLEMENT_EVIDENCE_UNVERIFIED', 'Settlement evidence could not be independently verified.', { statusCode: 422 });
    }
    if (typeof this.revenueEntries.claimSettlementAmount !== 'function') {
      throw new BillingDomainError('COMMERCIAL_SETTLEMENT_CAP_UNAVAILABLE', 'Atomic settlement ceiling enforcement is not configured.', { statusCode: 503 });
    }
    const claimedEntry = await this.revenueEntries.claimSettlementAmount(tenantId, entry._id, amountMinor, { session });
    if (!claimedEntry) {
      throw new BillingDomainError('COMMERCIAL_SETTLEMENT_EXCEEDS_ASSESSED_AMOUNT', 'The settlement amount would exceed the remaining assessed commercial amount.', { statusCode: 409 });
    }
    const record = {
      tenantId,
      revenueEntryId: String(entry._id),
      idempotencyKey,
      sourceReference: requireText(input.sourceReference, 'sourceReference', 255),
      evidenceType: requireText(input.evidenceType, 'evidenceType', 48).toUpperCase(),
      amountMinor,
      currency,
      status: 'VERIFIED',
      evidenceDigest: verification.digest,
      verifiedBy: actorId,
      verifiedAt: this.clock(),
      verificationReason: requireText(verification.reason || input.reason, 'verificationReason', 1000),
      correlationId: context.correlationId || null,
    };
    const settlement = await this.settlements.create(record, { session });
    await this.revenueEntries.appendEvidence(tenantId, entry._id, 'settlementEvidenceIds', settlement._id, { session });
    await recordBillingAudit(this.audit, { action: 'COMMERCIAL_SETTLEMENT_EVIDENCE_VERIFIED', actorId, tenantId, resourceType: 'RevenueSettlement', resourceId: String(settlement._id), newState: 'VERIFIED', reason: record.verificationReason, evidenceDigest: record.evidenceDigest, correlationId: context.correlationId || null, occurredAt: this.clock() }, { session });
    return Object.freeze({ settlement, idempotent: false });
  }
}

export default RevenueSettlementService;
