import { createHash } from 'node:crypto';
import { assertBillingCapability } from '../../config/billingRuntime.js';
import {
  BillingDomainError, addMinorAmounts, assertDate, assertPlainObject,
  normalizeCurrency, normalizeMinorAmount, minorAmountToMajorDecimal, recordBillingAudit,
  requireActor, requireTenant, requireText, requireTransactionSession,
} from './billingDomain.utils.js';

export function calculateInvoiceTotals({ lineItems = [], discountMinor = '0', taxSnapshot } = {}) {
  if (!Array.isArray(lineItems) || lineItems.length === 0) throw new BillingDomainError('BILLING_INVOICE_LINES_REQUIRED', 'At least one invoice line is required.');
  const currency = normalizeCurrency(lineItems[0].currency);
  const normalizedLines = lineItems.map((line, index) => {
    const lineCurrency = normalizeCurrency(line.currency);
    if (lineCurrency !== currency) throw new BillingDomainError('BILLING_INVOICE_CURRENCY_MISMATCH', 'All invoice lines must use the same currency.');
    const lineType = requireText(line.lineType || 'ONE_TIME', `lineItems[${index}].lineType`, 32).toUpperCase();
    if (!['SUBSCRIPTION', 'USAGE', 'ADD_ON', 'ONE_TIME'].includes(lineType)) throw new BillingDomainError('BILLING_INVOICE_LINE_TYPE_INVALID', 'Invoice tax and discount adjustments must be represented by their dedicated approved snapshots.');
    const quantity = line.quantity;
    if (!Number.isSafeInteger(quantity) || quantity < 1) throw new BillingDomainError('BILLING_INVOICE_QUANTITY_INVALID', `Invoice line ${index + 1} quantity must be a positive safe integer.`);
    const unitAmountMinor = normalizeMinorAmount(line.unitAmountMinor, { field: `lineItems[${index}].unitAmountMinor` });
    const total = BigInt(unitAmountMinor) * BigInt(quantity);
    if (total.toString().length > 30) throw new BillingDomainError('BILLING_INVOICE_LINE_OVERFLOW', 'Invoice line total exceeds the supported 30-digit minor-unit range.');
    return {
      lineType,
      itemCode: line.itemCode == null ? null : String(line.itemCode).trim(),
      description: requireText(line.description, `lineItems[${index}].description`, 500),
      quantity,
      unitAmountMinor,
      lineTotalMinor: total.toString(),
      currency,
      taxTreatment: requireText(line.taxTreatment || 'PENDING_REVIEW', `lineItems[${index}].taxTreatment`, 32).toUpperCase(),
      taxPolicyId: line.taxPolicyId == null ? null : String(line.taxPolicyId),
      sourceReference: line.sourceReference == null ? null : String(line.sourceReference),
      pricingSnapshot: assertPlainObject(line.pricingSnapshot || {}, `lineItems[${index}].pricingSnapshot`),
    };
  });
  const subtotalMinor = normalizeMinorAmount(addMinorAmounts(normalizedLines.map((line) => line.lineTotalMinor)), { field: 'subtotalMinor' });
  const normalizedDiscount = normalizeMinorAmount(discountMinor, { field: 'discountMinor' });
  if (BigInt(normalizedDiscount) > BigInt(subtotalMinor)) throw new BillingDomainError('BILLING_INVOICE_DISCOUNT_EXCEEDS_SUBTOTAL', 'Discount cannot exceed invoice subtotal.');
  const tax = taxSnapshot ? assertPlainObject(taxSnapshot, 'taxSnapshot') : { status: 'PENDING_REVIEW', policyId: null, amountMinor: '0', treatment: 'PENDING_REVIEW' };
  const taxMinor = normalizeMinorAmount(tax.amountMinor ?? '0', { field: 'taxSnapshot.amountMinor' });
  const totalMinor = normalizeMinorAmount((BigInt(subtotalMinor) - BigInt(normalizedDiscount) + BigInt(taxMinor)).toString(), { field: 'totalMinor' });
  return Object.freeze({ currency, lineItems: normalizedLines, subtotalMinor, discountMinor: normalizedDiscount, taxMinor, totalMinor, taxSnapshot: tax });
}

export class BillingInvoiceService {
  constructor({ repository, runtime, audit, invoiceDraftResolver, taxPolicyResolver, clock = () => new Date() } = {}) {
    if (!repository) throw new TypeError('BillingInvoiceService requires the canonical BillingRepository.');
    this.repository = repository;
    this.runtime = runtime || {};
    this.audit = audit;
    this.invoiceDraftResolver = invoiceDraftResolver;
    this.taxPolicyResolver = taxPolicyResolver;
    this.clock = clock;
  }

  async createDraft(input = {}, context = {}) {
    assertBillingCapability(this.runtime, 'invoiceDraftsEnabled');
    const tenantId = requireTenant(context);
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const billingAccountId = requireText(context.billingAccountId, 'authenticated billingAccountId', 128);
    if (input.billingAccountId != null && String(input.billingAccountId) !== billingAccountId) {
      throw new BillingDomainError('BILLING_ACCOUNT_OVERRIDE_REJECTED', 'Billing account identity must come from authenticated server context.', { statusCode: 403 });
    }
    const idempotencyKey = requireText(context.idempotencyKey || input.idempotencyKey, 'idempotencyKey', 255);
    if (typeof this.invoiceDraftResolver !== 'function') {
      throw new BillingDomainError('BILLING_INVOICE_SOURCE_UNAVAILABLE', 'A server-side subscription/usage invoice resolver is required; browser-supplied line items are not trusted.', { statusCode: 503 });
    }

    const source = await this.invoiceDraftResolver({
      tenantId,
      billingAccountId,
      requestedSubscriptionId: input.subscriptionId || null,
      requestedPeriodKey: input.periodKey || null,
    }, { session, correlationId: context.correlationId || null });
    if (!source || !Array.isArray(source.lineItems) || source.lineItems.length === 0) {
      throw new BillingDomainError('BILLING_INVOICE_SOURCE_INVALID', 'The server-side invoice resolver did not return validated billable line items.');
    }

    const periodStart = assertDate(source.periodStart, 'resolved periodStart');
    const periodEnd = assertDate(source.periodEnd, 'resolved periodEnd');
    const dueDate = assertDate(source.dueDate, 'resolved dueDate');
    if (periodEnd <= periodStart) throw new BillingDomainError('BILLING_INVOICE_PERIOD_INVALID', 'The resolved billing period end must be later than its start.');
    const periodKey = requireText(source.periodKey || `${periodStart.toISOString()}/${periodEnd.toISOString()}`, 'resolved periodKey', 100);
    const pricingSnapshot = assertPlainObject(source.pricingSnapshot, 'server pricingSnapshot');
    const resolvedTaxSnapshot = typeof this.taxPolicyResolver === 'function'
      ? await this.taxPolicyResolver({ tenantId, billingAccountId, currency: source.lineItems[0]?.currency, lineItems: source.lineItems, periodStart, periodEnd }, { session })
      : { status: 'PENDING_REVIEW', policyId: null, amountMinor: '0', treatment: 'PENDING_REVIEW' };
    const totals = calculateInvoiceTotals({
      lineItems: source.lineItems,
      discountMinor: source.discountMinor ?? '0',
      taxSnapshot: resolvedTaxSnapshot,
    });
    const subscriptionId = source.subscriptionId || null;
    const generationKey = createHash('sha256').update([
      tenantId, billingAccountId, subscriptionId ? String(subscriptionId) : 'ACCOUNT_PERIOD',
      periodStart.toISOString(), periodEnd.toISOString(), periodKey,
    ].join('|')).digest('hex');
    const snapshotData = {
      tenantId: String(tenantId), billingAccountId, subscriptionId: subscriptionId ? String(subscriptionId) : null,
      periodKey, periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString(), dueDate: dueDate.toISOString(),
      currency: totals.currency, subtotalMinor: totals.subtotalMinor, discountMinor: totals.discountMinor,
      taxMinor: totals.taxMinor, totalMinor: totals.totalMinor, lineItemsSnapshot: totals.lineItems,
      pricingSnapshot, taxSnapshot: totals.taxSnapshot,
    };
    const draftHash = createHash('sha256').update(JSON.stringify(snapshotData)).digest('hex');

    const resolveDuplicate = async () => {
      const byKey = typeof this.repository.findInvoiceByIdempotencyKey === 'function'
        ? await this.repository.findInvoiceByIdempotencyKey(tenantId, idempotencyKey, { session }) : null;
      const existing = byKey || (typeof this.repository.findInvoiceByGenerationKey === 'function'
        ? await this.repository.findInvoiceByGenerationKey(tenantId, generationKey, { session }) : null);
      if (!existing) return null;
      if (existing.draftHash !== draftHash) {
        throw new BillingDomainError('BILLING_INVOICE_IDEMPOTENCY_CONFLICT', 'An invoice generation key was reused with a different immutable billing snapshot.', { statusCode: 409 });
      }
      return Object.freeze({ invoice: existing, idempotent: true });
    };
    const duplicate = await resolveDuplicate();
    if (duplicate) return duplicate;

    const invoice = {
      tenantId,
      billingAccountId,
      subscriptionId,
      generationKey,
      idempotencyKey,
      draftHash,
      invoiceNumber: null,
      periodKey,
      periodStart,
      periodEnd,
      issueDate: null,
      issuedAt: null,
      dueDate,
      currency: totals.currency,
      subtotalMinor: totals.subtotalMinor,
      discountMinor: totals.discountMinor,
      taxMinor: totals.taxMinor,
      totalMinor: totals.totalMinor,
      amountPaidMinor: '0',
      amountDueMinor: totals.totalMinor,
      // Legacy read projections remain exact decimal strings; minor units are authoritative.
      subtotal: minorAmountToMajorDecimal(totals.subtotalMinor, totals.currency),
      discount: minorAmountToMajorDecimal(totals.discountMinor, totals.currency),
      tax: minorAmountToMajorDecimal(totals.taxMinor, totals.currency),
      total: minorAmountToMajorDecimal(totals.totalMinor, totals.currency),
      amountPaid: '0',
      amountDue: minorAmountToMajorDecimal(totals.totalMinor, totals.currency),
      status: 'DRAFT',
      lineItemsSnapshot: totals.lineItems,
      pricingSnapshot,
      taxSnapshot: totals.taxSnapshot,
      createdBy: actorId,
    };

    let saved;
    try {
      saved = await this.repository.createInvoiceDraft(invoice, totals.lineItems, { session });
    } catch (error) {
      if (error?.code !== 11000) throw error;
      const raced = await resolveDuplicate();
      if (raced) return raced;
      throw error;
    }
    await recordBillingAudit(this.audit, { action: 'BILLING_INVOICE_DRAFT_CREATED', actorId, tenantId, resourceType: 'Invoice', resourceId: String(saved._id), newState: 'DRAFT', reason: 'Draft invoice created from server-resolved subscription/usage and pricing snapshots.', correlationId: context.correlationId || null, occurredAt: this.clock() }, { session });
    return Object.freeze({ invoice: saved, idempotent: false });
  }

  async issue({ invoiceId, reason } = {}, context = {}) {
    assertBillingCapability(this.runtime, 'invoiceIssuanceEnabled');
    assertBillingCapability(this.runtime, 'lifecycleEnabled');
    const tenantId = requireTenant(context);
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const normalizedReason = requireText(reason, 'reason', 1000);
    const invoice = await this.repository.findInvoice(tenantId, invoiceId, { session });
    if (!invoice) throw new BillingDomainError('BILLING_INVOICE_NOT_FOUND', 'Invoice was not found in the authenticated tenant.', { statusCode: 404 });
    if (invoice.status !== 'DRAFT') throw new BillingDomainError('BILLING_INVOICE_STATE_INVALID', 'Only draft invoices can be issued.', { statusCode: 409 });
    if (invoice.taxSnapshot?.status !== 'APPROVED' || !invoice.taxSnapshot?.policyId) {
      throw new BillingDomainError('BILLING_TAX_POLICY_NOT_APPROVED', 'Invoice issuance requires an approved jurisdiction-specific tax treatment, including an explicit exemption or non-taxable policy.', { statusCode: 423 });
    }
    const issuedAt = this.clock();
    const year = issuedAt.getUTCFullYear();
    const invoiceNumber = await this.repository.allocateInvoiceNumber(year, { session });
    const snapshotHash = createHash('sha256').update(JSON.stringify({
      tenantId: String(invoice.tenantId), periodKey: invoice.periodKey, currency: invoice.currency,
      subtotalMinor: invoice.subtotalMinor, discountMinor: invoice.discountMinor, taxMinor: invoice.taxMinor,
      totalMinor: invoice.totalMinor, lineItemsSnapshot: invoice.lineItemsSnapshot,
      pricingSnapshot: invoice.pricingSnapshot, taxSnapshot: invoice.taxSnapshot,
    })).digest('hex');
    const updated = await this.repository.issueInvoice(tenantId, invoiceId, { invoiceNumber, issuedAt, issuedBy: actorId, snapshotHash }, { session });
    if (!updated) throw new BillingDomainError('BILLING_INVOICE_CONCURRENT_CHANGE', 'Invoice changed during issuance; reload before retrying.', { statusCode: 409 });
    await recordBillingAudit(this.audit, { action: 'BILLING_INVOICE_ISSUED', actorId, tenantId, resourceType: 'Invoice', resourceId: String(invoiceId), previousState: 'DRAFT', newState: 'OPEN', reason: normalizedReason, invoiceNumber, snapshotHash, correlationId: context.correlationId || null, occurredAt: issuedAt }, { session });
    return updated;
  }
}

export default BillingInvoiceService;
