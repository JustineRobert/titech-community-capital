import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const historySchema = new Schema({
  from: { type: String, default: null, immutable: true },
  to: { type: String, required: true, immutable: true },
  actorId: { type: String, required: true, immutable: true },
  reason: { type: String, required: true, maxlength: 1000, immutable: true },
  occurredAt: { type: Date, required: true, immutable: true },
  correlationId: { type: String, default: null, immutable: true },
}, { _id: false, strict: 'throw' });
const subscriptionSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  billingAccountId: { type: String, required: true, immutable: true, index: true },
  planId: { type: Schema.Types.ObjectId, required: true, immutable: true },
  planVersion: { type: Number, required: true, immutable: true, min: 1 },
  planCode: { type: String, required: true, immutable: true, uppercase: true },
  status: { type: String, enum: ['PENDING', 'TRIALING', 'ACTIVE', 'PAST_DUE', 'SUSPENDED', 'CANCELLED', 'EXPIRED'], default: 'PENDING', index: true },
  billingInterval: { type: String, required: true, enum: ['MONTHLY', 'QUARTERLY', 'ANNUAL', 'CUSTOM'], immutable: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  unitAmountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  unitAmount: { type: Schema.Types.Decimal128, required: true, immutable: true },
  quantity: { type: Number, required: true, min: 1, validate: Number.isSafeInteger, immutable: true },
  startDate: { type: Date, required: true, immutable: true },
  trialStartsAt: { type: Date, default: null, immutable: true },
  trialEndsAt: { type: Date, default: null, immutable: true },
  currentPeriodStart: { type: Date, default: null },
  currentPeriodEnd: { type: Date, default: null },
  nextRenewalDate: { type: Date, default: null },
  cancelAtPeriodEnd: { type: Boolean, default: false },
  cancelledAt: { type: Date, default: null },
  cancellationReason: { type: String, default: null, maxlength: 1000 },
  entitlementSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
  pricingSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
  idempotencyKey: { type: String, required: true, immutable: true, maxlength: 255 },
  stateHistory: { type: [historySchema], default: [] },
  createdBy: { type: String, required: true, immutable: true },
  approvedBy: { type: String, default: null },
}, { collection: 'titech_subscriptions', timestamps: true, strict: 'throw', versionKey: 'versionKey', optimisticConcurrency: true });
subscriptionSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, name: 'uniq_titech_subscription_tenant_idempotency' });
subscriptionSchema.index({ tenantId: 1, status: 1, currentPeriodEnd: 1 }, { name: 'idx_titech_subscription_tenant_status_period_end' });
subscriptionSchema.index({ tenantId: 1, createdAt: -1 });
const TitechSubscription = mongoose.models.TitechSubscription || mongoose.model('TitechSubscription', subscriptionSchema, 'titech_subscriptions');
export { subscriptionSchema, TitechSubscription };
export default TitechSubscription;
