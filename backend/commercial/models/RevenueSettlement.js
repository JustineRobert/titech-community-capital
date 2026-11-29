import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const revenueSettlementSchema = new Schema({
  tenantId: { type: String, required: true, immutable: true, index: true },
  revenueEntryId: { type: String, required: true, immutable: true, index: true },
  idempotencyKey: { type: String, required: true, immutable: true, maxlength: 255 },
  sourceReference: { type: String, required: true, immutable: true, maxlength: 255 },
  evidenceType: { type: String, required: true, enum: ['BANK_STATEMENT', 'PROVIDER_REPORT', 'CANONICAL_FINANCIAL_TRANSACTION', 'MANUAL_VERIFIED'], immutable: true },
  amountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  status: { type: String, required: true, enum: ['PENDING', 'VERIFIED', 'REJECTED', 'REVERSED'], default: 'PENDING', index: true },
  evidenceDigest: { type: String, required: true, immutable: true, match: /^[a-f0-9]{64}$/ },
  verifiedBy: { type: String, default: null },
  verifiedAt: { type: Date, default: null },
  verificationReason: { type: String, default: null, maxlength: 1000 },
  correlationId: { type: String, default: null, immutable: true },
}, { collection: 'commercial_revenue_settlements', timestamps: true, strict: 'throw', versionKey: 'versionKey', optimisticConcurrency: true });
revenueSettlementSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, name: 'uniq_tenant_revenue_settlement_idempotency' });
revenueSettlementSchema.index({ tenantId: 1, sourceReference: 1, evidenceType: 1 }, { unique: true, name: 'uniq_tenant_revenue_settlement_source' });
const RevenueSettlement = mongoose.models.CommercialRevenueSettlement || mongoose.model('CommercialRevenueSettlement', revenueSettlementSchema, 'commercial_revenue_settlements');
export { revenueSettlementSchema, RevenueSettlement };
export default RevenueSettlement;
