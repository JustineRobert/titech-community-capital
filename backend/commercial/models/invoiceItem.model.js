import mongoose from 'mongoose';

const { Schema } = mongoose;
const MINOR_PATTERN = /^(0|[1-9]\d{0,29})$/;
const invoiceItemSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  invoiceId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  lineNumber: { type: Number, required: true, min: 1, validate: Number.isSafeInteger, immutable: true },
  lineType: { type: String, required: true, enum: ['SUBSCRIPTION', 'USAGE', 'ADD_ON', 'ONE_TIME', 'DISCOUNT', 'TAX', 'CREDIT'], immutable: true },
  itemCode: { type: String, default: null, maxlength: 100, immutable: true },
  description: { type: String, required: true, maxlength: 500, immutable: true },
  quantity: { type: Number, required: true, min: 0, validate: Number.isSafeInteger, immutable: true },
  unitAmountMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  lineTotalMinor: { type: String, required: true, match: MINOR_PATTERN, immutable: true },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/, immutable: true },
  taxTreatment: { type: String, required: true, enum: ['NOT_APPLICABLE', 'ZERO_RATED', 'EXEMPT', 'TAXABLE', 'PENDING_REVIEW'], immutable: true },
  taxPolicyId: { type: String, default: null, immutable: true },
  sourceReference: { type: String, default: null, immutable: true },
  pricingSnapshot: { type: Schema.Types.Mixed, required: true, immutable: true },
}, { collection: 'titech_billing_invoice_items', timestamps: true, strict: 'throw', versionKey: false });
invoiceItemSchema.index({ tenantId: 1, invoiceId: 1, lineNumber: 1 }, { unique: true, name: 'uniq_tenant_invoice_line_number' });
const BillingInvoiceItem = mongoose.models.BillingInvoiceItem || mongoose.model('BillingInvoiceItem', invoiceItemSchema, 'titech_billing_invoice_items');
export { invoiceItemSchema, BillingInvoiceItem };
export default BillingInvoiceItem;
