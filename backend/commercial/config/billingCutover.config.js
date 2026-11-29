/** Canonical collection and cutover contract; default operation remains read-only. */

export const BILLING_COLLECTIONS = Object.freeze({
  plans: 'titech_billing_plans',
  subscriptions: 'titech_subscriptions',
  subscriptionItems: 'titech_subscription_items',
  entitlements: 'titech_billing_entitlements',
  invoices: 'titech_billing_invoices',
  invoiceItems: 'titech_billing_invoice_items',
  payments: 'titech_billing_payments',
  allocations: 'titech_billing_payment_allocations',
  revenueEntries: 'commercial_revenue_entries',
  revenueSettlements: 'commercial_revenue_settlements',
});

export const BILLING_CUTOVER_MODE = 'READ_ONLY';
export const BILLING_CUTOVER_DEFAULTS = Object.freeze({
  mode: BILLING_CUTOVER_MODE,
  legacyDataPreserved: true,
  destructiveMigrationAllowed: false,
  communityLedgerMutationAllowed: false,
  liveCollectionAllowed: false,
  productionLedgerPostingAllowed: false,
  productionApproved: false,
});

export function getBillingCutoverConfig(runtime = {}) {
  return Object.freeze({
    ...BILLING_CUTOVER_DEFAULTS,
    requestedWriteMode: runtime.lifecycleEnabled === true,
    effectiveWriteMode: runtime.lifecycleEnabled === true ? 'GATED' : BILLING_CUTOVER_MODE,
  });
}
