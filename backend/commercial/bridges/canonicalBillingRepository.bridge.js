/**
 * Adapter for the existing canonical billing payment service contract.
 * All lookups are tenant-scoped except provider-reference lookup, which is
 * followed by a tenant assertion in the payment service itself.
 */

export function createCanonicalBillingRepositoryBridge({ BillingPayment, BillingInvoice } = {}) {
  for (const [name, model] of [['BillingPayment', BillingPayment], ['BillingInvoice', BillingInvoice]]) {
    if (!model || typeof model.findOne !== 'function' || typeof model.findOneAndUpdate !== 'function' || typeof model.create !== 'function') {
      throw new TypeError(`Canonical billing repository bridge requires ${name}.`);
    }
  }

  const withSession = (query, session) => (session && typeof query.session === 'function' ? query.session(session) : query);
  return Object.freeze({
    BillingPayment,
    async findBillingPaymentByIdempotencyKey(tenantId, idempotencyKey, { session } = {}) {
      return withSession(BillingPayment.findOne({ tenantId, idempotencyKey }), session).lean();
    },
    async findBillingPaymentByProviderPaymentId(provider, providerPaymentId, { session } = {}) {
      return withSession(BillingPayment.findOne({ provider, providerPaymentId }), session).lean();
    },
    async findInvoiceById(tenantId, invoiceId, { session } = {}) {
      return withSession(BillingInvoice.findOne({ _id: invoiceId, tenantId }), session).lean();
    },
    async createBillingPayment(record, { session } = {}) {
      const [created] = await BillingPayment.create([record], session ? { session } : {});
      return created.toObject ? created.toObject() : created;
    },
    async updateBillingPaymentById(tenantId, paymentId, update, { session } = {}) {
      return BillingPayment.findOneAndUpdate(
        { _id: paymentId, tenantId },
        update,
        { new: true, runValidators: true, ...(session ? { session } : {}) },
      ).lean();
    },
    async claimBillingPaymentSettlement(tenantId, paymentId, { session } = {}) {
      return BillingPayment.findOneAndUpdate(
        { _id: paymentId, tenantId, status: 'PENDING' },
        { $set: { status: 'PROCESSING', settlementClaimedAt: new Date() } },
        { new: true, runValidators: true, ...(session ? { session } : {}) },
      ).lean();
    },
  });
}

export default createCanonicalBillingRepositoryBridge;
