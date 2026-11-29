import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const revenueAuditSchema = new Schema({
  event: { type: String, required: true, immutable: true },
  actorId: { type: String, required: true, immutable: true },
  reason: { type: String, default: null, maxlength: 1000, immutable: true },
  occurredAt: { type: Date, required: true, immutable: true },
  correlationId: { type: String, default: null, immutable: true },
}, { _id: false, strict: 'throw' });
const revenueEntrySchema = new Schema({
  tenantId: { type: String, required: true, immutable: true, index: true },
  feeAssessmentId: { type: String, required: true, immutable: true },
  sourceEventId: { type: String, required: true, immutable: true },
  sourceModule: { type: String, required: true, immutable: true },
  serviceId: { type: String, required: true, immutable: true },
  payerId: { type: String, required: true, immutable: true },
  amountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  // Exact Decimal128 accumulator in minor units, used only for atomic ceiling checks.
  settledMinorDecimal: { type: Schema.Types.Decimal128, default: '0' },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  pricingSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
  status: { type: String, enum: ['ASSESSED', 'INVOICED', 'SETTLEMENT_PENDING', 'SETTLED', 'DISPUTED', 'REVERSED'], default: 'ASSESSED', index: true },
  settlementEvidenceIds: { type: [String], default: [] },
  reversalEvidenceIds: { type: [String], default: [] },
  audit: { type: [revenueAuditSchema], default: [] },
}, { collection: 'commercial_revenue_entries', timestamps: true, strict: 'throw', versionKey: 'versionKey', optimisticConcurrency: true });
revenueEntrySchema.index({ tenantId: 1, feeAssessmentId: 1 }, { unique: true, name: 'uniq_tenant_fee_assessment_revenue_entry' });
revenueEntrySchema.index({ tenantId: 1, status: 1, createdAt: -1 });
const RevenueEntry = mongoose.models.CommercialRevenueEntry || mongoose.model('CommercialRevenueEntry', revenueEntrySchema, 'commercial_revenue_entries');
export { revenueEntrySchema, RevenueEntry };
export default RevenueEntry;
