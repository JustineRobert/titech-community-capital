import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const subscriptionItemSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  subscriptionId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  itemCode: { type: String, required: true, uppercase: true, trim: true, immutable: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, immutable: true, maxlength: 500 },
  quantity: { type: Number, required: true, min: 1, validate: Number.isSafeInteger, immutable: true },
  unitAmountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  totalAmountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  effectiveFrom: { type: Date, required: true, immutable: true },
  effectiveUntil: { type: Date, default: null, immutable: true },
  pricingSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
}, { collection: 'titech_subscription_items', timestamps: true, strict: 'throw', versionKey: false });
subscriptionItemSchema.index({ tenantId: 1, subscriptionId: 1, itemCode: 1 }, { unique: true, name: 'uniq_tenant_subscription_item_code' });
const SubscriptionItem = mongoose.models.TitechSubscriptionItem || mongoose.model('TitechSubscriptionItem', subscriptionItemSchema, 'titech_subscription_items');
export { subscriptionItemSchema, SubscriptionItem };
export default SubscriptionItem;
