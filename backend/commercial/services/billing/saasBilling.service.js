import { assertBillingCapability } from '../../config/billingRuntime.js';
import { BillingDomainError, requireActor, requireTenant } from './billingDomain.utils.js';

/** Application façade; delegates to the single plan, subscription and invoice authorities. */
export class SaaSBillingService {
  constructor({ planService, subscriptionService, invoiceService, runtime } = {}) {
    if (!planService || !subscriptionService || !invoiceService) {
      throw new TypeError('SaaSBillingService requires the canonical plan, subscription and invoice services.');
    }
    this.planService = planService;
    this.subscriptionService = subscriptionService;
    this.invoiceService = invoiceService;
    this.runtime = runtime || {};
  }

  async onboardInstitution({ planId, billingAccountId, idempotencyKey, trial = false } = {}, context = {}) {
    assertBillingCapability(this.runtime, 'lifecycleEnabled');
    requireTenant(context);
    requireActor(context);
    if (billingAccountId && context.billingAccountId && String(billingAccountId) !== String(context.billingAccountId)) {
      throw new BillingDomainError('BILLING_ACCOUNT_OVERRIDE_REJECTED', 'Billing account identity must come from authenticated server context.', { statusCode: 403 });
    }
    const subscription = await this.subscriptionService.create({ planId, idempotencyKey, trial }, context);
    return Object.freeze({ subscription, invoice: null, payment: null, note: 'Subscription is created in a non-collection state. Invoice/payment activation remains independently gated.' });
  }

  async createInvoiceDraft(input, context = {}) {
    assertBillingCapability(this.runtime, 'invoiceDraftsEnabled');
    if (String(input?.tenantId || '') && String(input.tenantId) !== String(context.tenantId)) {
      throw new BillingDomainError('BILLING_TENANT_OVERRIDE_REJECTED', 'Tenant identity is derived from authenticated server context, not request data.', { statusCode: 403 });
    }
    return this.invoiceService.createDraft(input, context);
  }
}

export default SaaSBillingService;
