import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const planSchema = new Schema({
  code: { type: String, required: true, uppercase: true, trim: true, match: /^[A-Z0-9][A-Z0-9_-]{1,39}$/, immutable: true },
  version: { type: Number, required: true, min: 1, validate: Number.isSafeInteger, immutable: true },
  name: { type: String, required: true, trim: true, maxlength: 120, immutable: true },
  description: { type: String, default: '', maxlength: 2000, immutable: true },
  tier: { type: String, required: true, enum: ['FREE', 'STARTER', 'GROWTH', 'PROFESSIONAL', 'ENTERPRISE', 'CUSTOM'], immutable: true },
  billingInterval: { type: String, required: true, enum: ['MONTHLY', 'QUARTERLY', 'ANNUAL', 'CUSTOM'], immutable: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  priceMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  includedEntitlements: { type: Schema.Types.Mixed, required: true, default: {}, immutable: true },
  usagePricingSnapshot: { type: Schema.Types.Mixed, default: {}, immutable: true },
  trialPolicy: { type: Schema.Types.Mixed, default: { eligible: false }, immutable: true },
  status: { type: String, required: true, enum: ['DRAFT', 'ACTIVE', 'RETIRED'], default: 'DRAFT' },
  isActive: { type: Boolean, default: false, index: true },
  isPublic: { type: Boolean, default: false, index: true },
  effectiveFrom: { type: Date, required: true, immutable: true },
  effectiveUntil: { type: Date, default: null, immutable: true },
  createdBy: { type: String, required: true, immutable: true },
  approvedBy: { type: String, default: null },
  approvedAt: { type: Date, default: null },
  approvalReason: { type: String, default: null, maxlength: 1000 },
}, { collection: 'titech_billing_plans', timestamps: true, strict: 'throw', versionKey: 'versionKey', optimisticConcurrency: true });

planSchema.pre('validate', function validateBillingPlan() {
  if (this.effectiveUntil && this.effectiveUntil <= this.effectiveFrom) this.invalidate('effectiveUntil', 'effectiveUntil must be later than effectiveFrom.');
  if (this.status === 'ACTIVE' && (!this.isActive || !this.approvedBy || !this.approvedAt || this.approvedBy === this.createdBy)) {
    this.invalidate('status', 'An active plan requires a distinct maker and checker and an approval timestamp.');
  }
});
planSchema.index({ code: 1, version: 1 }, { unique: true, name: 'uniq_titech_billing_plan_code_version' });
planSchema.index({ tier: 1, isActive: 1, isPublic: 1, effectiveFrom: -1 }, { name: 'idx_titech_billing_plan_tier_active_public_effective' });

const BillingPlan = mongoose.models.TitechBillingPlan || mongoose.model('TitechBillingPlan', planSchema, 'titech_billing_plans');
export { planSchema as billingPlanSchema, BillingPlan };
export default BillingPlan;
