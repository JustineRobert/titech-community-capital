import mongoose from 'mongoose';

const { Schema } = mongoose;
const entitlementSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  subscriptionId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  planId: { type: Schema.Types.ObjectId, required: true, immutable: true },
  planVersion: { type: Number, required: true, immutable: true, min: 1 },
  featureCode: { type: String, required: true, uppercase: true, trim: true, immutable: true, maxlength: 100 },
  enabled: { type: Boolean, required: true, immutable: true },
  limitValue: { type: String, default: null, immutable: true, match: /^(0|[1-9]\d{0,29})$/ },
  unit: { type: String, default: null, immutable: true, maxlength: 40 },
  effectiveFrom: { type: Date, required: true, immutable: true },
  effectiveUntil: { type: Date, default: null, immutable: true },
  sourceSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
}, { collection: 'titech_billing_entitlements', timestamps: true, strict: 'throw', versionKey: false });
entitlementSchema.index({ tenantId: 1, subscriptionId: 1, featureCode: 1 }, { unique: true, name: 'uniq_tenant_subscription_feature_entitlement' });
entitlementSchema.index({ tenantId: 1, effectiveUntil: 1, enabled: 1 });
const BillingEntitlement = mongoose.models.TitechBillingEntitlement || mongoose.model('TitechBillingEntitlement', entitlementSchema, 'titech_billing_entitlements');
export { entitlementSchema, BillingEntitlement };
export default BillingEntitlement;
