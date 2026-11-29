/** Tenant-scoped persistence adapter for commercial revenue assessment records. */
export class RevenueEntryRepository {
  constructor({ model } = {}) {
    if (!model) throw new TypeError('RevenueEntryRepository requires a Mongoose model.');
    this.model = model;
  }

  async findByAssessment(tenantId, feeAssessmentId, { session } = {}) {
    let query = this.model.findOne({ tenantId: String(tenantId), feeAssessmentId: String(feeAssessmentId) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async create(record, { session } = {}) {
    const [created] = await this.model.create([record], session ? { session } : {});
    return created.toObject ? created.toObject() : created;
  }

  async findById(tenantId, id, { session } = {}) {
    let query = this.model.findOne({ _id: id, tenantId: String(tenantId) });
    if (session) query = query.session(session);
    return query.lean();
  }

  async transition(tenantId, id, expectedStatus, update, { session } = {}) {
    return this.model.findOneAndUpdate(
      { _id: id, tenantId: String(tenantId), status: expectedStatus },
      update,
      { new: true, runValidators: true, ...(session ? { session } : {}) },
    ).lean();
  }

  async claimSettlementAmount(tenantId, id, amountMinor, { session } = {}) {
    const Decimal128 = this.model.base?.Types?.Decimal128;
    if (!Decimal128?.fromString) throw new TypeError('RevenueEntry model must expose Mongoose Decimal128 for exact settlement caps.');
    const requested = Decimal128.fromString(String(amountMinor));
    const zero = Decimal128.fromString('0');
    const current = { $ifNull: ['$settledMinorDecimal', zero] };
    const next = { $add: [current, requested] };
    return this.model.findOneAndUpdate(
      {
        _id: id,
        tenantId: String(tenantId),
        $expr: { $lte: [next, { $toDecimal: '$amountMinor' }] },
      },
      [{
        $set: {
          settledMinorDecimal: next,
          status: {
            $cond: [
              { $eq: [next, { $toDecimal: '$amountMinor' }] },
              'SETTLED',
              'SETTLEMENT_PENDING',
            ],
          },
        },
      }],
      { new: true, ...(session ? { session } : {}) },
    ).lean();
  }

  async appendEvidence(tenantId, id, field, evidenceId, { session } = {}) {
    if (!['settlementEvidenceIds', 'reversalEvidenceIds'].includes(field)) throw new TypeError('Unsupported evidence collection field.');
    return this.model.findOneAndUpdate(
      { _id: id, tenantId: String(tenantId), [field]: { $ne: String(evidenceId) } },
      { $addToSet: { [field]: String(evidenceId) } },
      { new: true, runValidators: true, ...(session ? { session } : {}) },
    ).lean();
  }
}

export default RevenueEntryRepository;
