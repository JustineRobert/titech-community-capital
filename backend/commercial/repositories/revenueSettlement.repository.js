/** Tenant-scoped persistence adapter for verified settlement evidence. */
export class RevenueSettlementRepository {
  constructor({ model } = {}) {
    if (!model) throw new TypeError('RevenueSettlementRepository requires a Mongoose model.');
    this.model = model;
  }

  async findByIdempotencyKey(tenantId, key, { session } = {}) {
    let query = this.model.findOne({ tenantId: String(tenantId), idempotencyKey: String(key) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async create(record, { session } = {}) {
    const [created] = await this.model.create([record], session ? { session } : {});
    return created.toObject ? created.toObject() : created;
  }

  async verify(tenantId, id, { actorId, reason, verifiedAt, session } = {}) {
    return this.model.findOneAndUpdate(
      { _id: id, tenantId: String(tenantId), status: 'PENDING' },
      { $set: { status: 'VERIFIED', verifiedBy: String(actorId), verifiedAt, verificationReason: reason } },
      { new: true, runValidators: true, ...(session ? { session } : {}) },
    ).lean();
  }

  async findById(tenantId, id, { session } = {}) {
    let query = this.model.findOne({ _id: id, tenantId: String(tenantId) });
    if (session) query = query.session(session);
    return query.lean();
  }
}

export default RevenueSettlementRepository;
