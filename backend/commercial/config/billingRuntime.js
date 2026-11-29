/**
 * Runtime capability gates for commercial billing.
 * All money-moving and financial-posting controls are OFF unless explicitly
 * configured by a trusted server environment. This module contains no secrets.
 */

import { BillingDomainError } from '../services/billing/billingDomain.utils.js';

function readBoolean(value, fallback = false) {
  if (value == null || String(value).trim() === '') return fallback;
  const normalized = String(value).trim().toLowerCase();
  if (['true', '1', 'on'].includes(normalized)) return true;
  if (['false', '0', 'off'].includes(normalized)) return false;
  return fallback;
}

export function getBillingRuntimeConfig(env = process.env) {
  return Object.freeze({
    lifecycleEnabled: readBoolean(env.TITECH_BILLING_LIFECYCLE_ENABLED, false),
    planManagementEnabled: readBoolean(env.TITECH_BILLING_PLAN_MANAGEMENT_ENABLED, false),
    invoiceDraftsEnabled: readBoolean(env.TITECH_BILLING_INVOICE_DRAFTS_ENABLED, false),
    invoiceIssuanceEnabled: readBoolean(env.TITECH_BILLING_INVOICE_ISSUANCE_ENABLED, false),
    paymentInitiationEnabled: readBoolean(env.TITECH_BILLING_PAYMENT_INITIATION_ENABLED, false),
    sandboxPaymentsEnabled: readBoolean(env.TITECH_BILLING_SANDBOX_PAYMENTS_ENABLED, false),
    livePaymentCollectionEnabled: readBoolean(env.TITECH_BILLING_LIVE_COLLECTION_ENABLED, false),
    settlementProcessingEnabled: readBoolean(env.TITECH_BILLING_SETTLEMENT_PROCESSING_ENABLED, false),
    refundInitiationEnabled: readBoolean(env.TITECH_BILLING_REFUND_INITIATION_ENABLED, false),
    automatedCollectionsEnabled: readBoolean(env.TITECH_BILLING_AUTOMATED_COLLECTIONS_ENABLED, false),
    billingLedgerPostingEnabled: readBoolean(env.TITECH_BILLING_LEDGER_POSTING_ENABLED, false),
    notificationDeliveryEnabled: readBoolean(env.TITECH_BILLING_NOTIFICATION_DELIVERY_ENABLED, false),
    productionApproved: false,
  });
}

export function assertBillingCapability(config, capability) {
  if (!config || config[capability] !== true) {
    throw new BillingDomainError('BILLING_CAPABILITY_DISABLED', `Commercial billing capability '${capability}' is disabled.`, {
      statusCode: 423,
      details: { capability, productionApproved: false },
    });
  }
  if (['livePaymentCollectionEnabled', 'settlementProcessingEnabled', 'refundInitiationEnabled', 'automatedCollectionsEnabled', 'billingLedgerPostingEnabled'].includes(capability) && config.productionApproved !== true) {
    throw new BillingDomainError('BILLING_PRODUCTION_APPROVAL_REQUIRED', `Capability '${capability}' requires an independent production approval gate.`, { statusCode: 423 });
  }
  return true;
}

export const billingRuntime = getBillingRuntimeConfig();
