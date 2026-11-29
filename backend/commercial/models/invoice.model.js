import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const invoiceSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  billingAccountId: { type: String, required: true, immutable: true },
  subscriptionId: { type: Schema.Types.ObjectId, default: null, immutable: true, index: true },
  // Assigned exactly once by the guarded DRAFT -> OPEN issuance transition.
  invoiceNumber: { type: String, default: null, trim: true },
  generationKey: { type: String, default: null, immutable: true, maxlength: 255 },
  idempotencyKey: { type: String, default: null, immutable: true, maxlength: 255 },
  draftHash: { type: String, default: null, immutable: true, match: /^[a-f0-9]{64}$/ },
  periodKey: { type: String, required: true, immutable: true, maxlength: 100 },
  periodStart: { type: Date, required: true, immutable: true },
  periodEnd: { type: Date, required: true, immutable: true },
  issueDate: { type: Date, default: null },
  issuedAt: { type: Date, default: null },
  dueDate: { type: Date, required: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  subtotalMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  discountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  taxMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  totalMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  amountPaidMinor: { type: String, required: true, match: MINOR_PATTERN, default: '0' },
  amountDueMinor: { type: String, required: true, match: MINOR_PATTERN },
  subtotal: { type: Schema.Types.Decimal128, required: true, immutable: true },
  discount: { type: Schema.Types.Decimal128, required: true, immutable: true },
  tax: { type: Schema.Types.Decimal128, required: true, immutable: true },
  total: { type: Schema.Types.Decimal128, required: true, immutable: true },
  amountPaid: { type: Schema.Types.Decimal128, required: true, default: '0' },
  amountDue: { type: Schema.Types.Decimal128, required: true },
  status: { type: String, enum: ['DRAFT', 'OPEN', 'PARTIALLY_PAID', 'PAID', 'PAST_DUE', 'VOID', 'UNCOLLECTIBLE', 'REFUNDED', 'DISPUTED', 'CREDITED'], default: 'DRAFT', index: true },
  lineItemsSnapshot: { type: [Schema.Types.Mixed], required: true, immutable: true },
  pricingSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
  taxSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
  snapshotHash: { type: String, default: null, immutable: true, match: /^[a-f0-9]{64}$/ },
  createdBy: { type: String, required: true, immutable: true },
  issuedBy: { type: String, default: null },
  disputeReason: { type: String, default: null, maxlength: 1000 },
}, { collection: 'titech_billing_invoices', timestamps: true, strict: 'throw', versionKey: 'versionKey', optimisticConcurrency: true });
invoiceSchema.index({ invoiceNumber: 1 }, { unique: true, partialFilterExpression: { invoiceNumber: { $type: 'string' } }, name: 'uniq_titech_billing_invoice_number' });
invoiceSchema.index({ generationKey: 1 }, { unique: true, name: 'uniq_titech_billing_invoice_generation_key' });
invoiceSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, partialFilterExpression: { idempotencyKey: { $type: 'string' } }, name: 'uniq_titech_billing_invoice_tenant_idempotency' });
invoiceSchema.index({ tenantId: 1, createdAt: -1 }, { name: 'idx_titech_billing_invoice_tenant_created' });
invoiceSchema.index({ tenantId: 1, status: 1, dueDate: 1 }, { name: 'idx_titech_billing_invoice_tenant_status_due' });
invoiceSchema.index({ tenantId: 1, subscriptionId: 1, periodKey: 1 }, { unique: true, partialFilterExpression: { subscriptionId: { $type: 'objectId' } }, name: 'uniq_tenant_subscription_invoice_period' });
const BillingInvoice = mongoose.models.BillingInvoice || mongoose.model('BillingInvoice', invoiceSchema, 'titech_billing_invoices');
export { invoiceSchema, BillingInvoice };
export default BillingInvoice;
