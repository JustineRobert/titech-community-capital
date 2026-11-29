/**
 * Canonical tenant-scoped repository for SaaS billing persistence.
 * Models are injected from TITech's Mongoose registry; this module does not
 * open a second database connection or claim ledger authority.
 */

function requireModel(models, key) {
  const model = models?.[key];
  if (!model || typeof model.findOne !== 'function' || typeof model.create !== 'function') {
    throw new TypeError(`BillingRepository requires the registered ${key} model.`);
  }
  return model;
}

function sessionOptions(session) {
  return session ? { session } : {};
}

export class BillingRepository {
  constructor({ models, connection } = {}) {
    this.models = Object.freeze({
      Plan: requireModel(models, 'Plan'),
      Subscription: requireModel(models, 'Subscription'),
      Entitlement: requireModel(models, 'Entitlement'),
      Invoice: requireModel(models, 'Invoice'),
      InvoiceItem: requireModel(models, 'InvoiceItem'),
      ...(models?.SubscriptionItem ? { SubscriptionItem: models.SubscriptionItem } : {}),
    });
    if (!connection || typeof connection.startSession !== 'function') {
      throw new TypeError('BillingRepository requires the established Mongoose connection.');
    }
    this.connection = connection;
  }

  async withTransaction(work, { session = null } = {}) {
    if (session) return work(session);
    const transactionSession = await this.connection.startSession();
    try {
      let result;
      await transactionSession.withTransaction(async () => { result = await work(transactionSession); });
      return result;
    } finally {
      await transactionSession.endSession();
    }
  }

  async findLatestPlanVersion(code, { session } = {}) {
    let query = this.models.Plan.findOne({ code: String(code).toUpperCase() }).sort({ version: -1 });
    if (session) query = query.session(session);
    return query.lean();
  }

  async findPlanById(id, { session } = {}) {
    let query = this.models.Plan.findById(id);
    if (session) query = query.session(session);
    return query.lean();
  }

  async findActivePlanById(id, at = new Date(), { session } = {}) {
    let query = this.models.Plan.findOne({ _id: id, status: 'ACTIVE', isActive: true, effectiveFrom: { $lte: at }, $or: [{ effectiveUntil: null }, { effectiveUntil: { $gt: at } }] });
    if (session) query = query.session(session);
    return query.lean();
  }

  async createPlan(record, { session } = {}) {
    const [created] = await this.models.Plan.create([record], sessionOptions(session));
    return created.toObject ? created.toObject() : created;
  }

  async activatePlan(id, { actorId, reason, approvedAt }, { session } = {}) {
    return this.models.Plan.findOneAndUpdate(
      { _id: id, status: 'DRAFT', isActive: false, createdBy: { $ne: String(actorId) } },
      { $set: { status: 'ACTIVE', isActive: true, approvedBy: String(actorId), approvedAt, approvalReason: reason } },
      { new: true, runValidators: true, ...sessionOptions(session) },
    ).lean();
  }

  async findSubscriptionByIdempotencyKey(tenantId, idempotencyKey, { session } = {}) {
    let query = this.models.Subscription.findOne({ tenantId, idempotencyKey: String(idempotencyKey) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async createSubscription(record, { session } = {}) {
    return this.withTransaction(async (tx) => {
      const [created] = await this.models.Subscription.create([record], { session: tx });
      const entitlementRows = Object.entries(record.entitlementSnapshot || {}).map(([featureCode, value]) => ({
        tenantId: record.tenantId,
        subscriptionId: created._id,
        planId: record.planId,
        planVersion: record.planVersion,
        featureCode: String(featureCode).toUpperCase(),
        enabled: value === true || value?.enabled === true,
        limitValue: value?.limit == null ? null : String(value.limit),
        unit: value?.unit == null ? null : String(value.unit),
        effectiveFrom: record.startDate,
        sourceSnapshot: { value },
      }));
      if (entitlementRows.length) await this.models.Entitlement.insertMany(entitlementRows, { session: tx, ordered: true });
      return created.toObject ? created.toObject() : created;
    }, { session });
  }

  async findSubscription(tenantId, id, { session } = {}) {
    let query = this.models.Subscription.findOne({ _id: id, tenantId });
    if (session) query = query.session(session);
    return query.lean();
  }

  async transitionSubscription(tenantId, id, expectedStatus, update, { session } = {}) {
    return this.models.Subscription.findOneAndUpdate(
      { _id: id, tenantId, status: expectedStatus },
      update,
      { new: true, runValidators: true, ...sessionOptions(session) },
    ).lean();
  }

  async createInvoiceDraft(invoice, lineItems, { session } = {}) {
    return this.withTransaction(async (tx) => {
      const [created] = await this.models.Invoice.create([invoice], { session: tx });
      if (lineItems.length) {
        await this.models.InvoiceItem.insertMany(lineItems.map((item, index) => ({ ...item, invoiceId: created._id, tenantId: invoice.tenantId, lineNumber: index + 1 })), { session: tx, ordered: true });
      }
      return created.toObject ? created.toObject() : created;
    }, { session });
  }

  async findInvoiceByIdempotencyKey(tenantId, idempotencyKey, { session } = {}) {
    let query = this.models.Invoice.findOne({ tenantId, idempotencyKey: String(idempotencyKey) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async findInvoiceByGenerationKey(tenantId, generationKey, { session } = {}) {
    let query = this.models.Invoice.findOne({ tenantId, generationKey: String(generationKey) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async findInvoice(tenantId, id, { session } = {}) {
    let query = this.models.Invoice.findOne({ _id: id, tenantId });
    if (session) query = query.session(session);
    return query.lean();
  }

  async issueInvoice(tenantId, id, { invoiceNumber, issuedAt, issuedBy, snapshotHash }, { session } = {}) {
    return this.models.Invoice.findOneAndUpdate(
      { _id: id, tenantId, status: 'DRAFT', invoiceNumber: null },
      { $set: { status: 'OPEN', invoiceNumber, issueDate: issuedAt, issuedAt, issuedBy, snapshotHash } },
      { new: true, runValidators: true, ...sessionOptions(session) },
    ).lean();
  }

  async allocateInvoiceNumber(year, { session } = {}) {
    const collection = this.connection.db.collection('titech_billing_counters');
    const result = await collection.findOneAndUpdate(
      { _id: `invoice:${year}` },
      { $inc: { sequence: 1 }, $setOnInsert: { createdAt: new Date() } },
      { upsert: true, returnDocument: 'after', ...(session ? { session } : {}) },
    );
    const counter = result?.value || result;
    const sequence = Number(counter?.sequence);
    if (!Number.isSafeInteger(sequence) || sequence < 1) throw new Error('Atomic invoice number allocation returned an invalid sequence.');
    return `TIT-${year}-${String(sequence).padStart(6, '0')}`;
  }
}

export default BillingRepository;
