import mongoose from 'mongoose';

const { Schema } = mongoose;
const historySchema = new Schema({
  fromStatus: { type: String, default: null, maxlength: 64 },
  toStatus: { type: String, required: true, maxlength: 64 },
  actorId: { type: String, required: true, maxlength: 128 },
  action: { type: String, required: true, maxlength: 120 },
  reason: { type: String, default: null, maxlength: 1000 },
  at: { type: Date, required: true, default: Date.now },
}, { _id: false, strict: 'throw' });

const schema = new Schema({
  tenantId: { type: String, required: true, immutable: true, trim: true, lowercase: true, maxlength: 100, index: true },
  programmeId: { type: Schema.Types.ObjectId, required: true, immutable: true, index: true },
  programmeCode: { type: String, required: true, immutable: true, enum: ['PDM', 'EMYOOGA'] },
  organisationReference: { type: String, required: true, immutable: true, maxlength: 64 },
  organisationType: { type: String, required: true, enum: ['PDM_SACCO', 'ENTERPRISE_GROUP', 'COMMUNITY_GROUP', 'COOPERATIVE', 'EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'] },
  legalName: { type: String, required: true, trim: true, maxlength: 180 },
  registrationReference: { type: String, default: null, trim: true, maxlength: 120 },
  districtCode: { type: String, default: null, trim: true, uppercase: true, maxlength: 80 },
  parishCode: { type: String, default: null, trim: true, uppercase: true, maxlength: 80 },
  membershipCount: { type: Number, default: null, min: 0, validate: (value) => value === null || Number.isSafeInteger(value) },
  evidenceReferences: { type: [String], default: [], validate: (items) => items.length <= 30 },
  status: { type: String, enum: ['DRAFT', 'SUBMITTED', 'VERIFIED', 'REJECTED'], default: 'DRAFT', required: true, index: true },
  createdBy: { type: String, required: true, immutable: true, maxlength: 128 },
  reviewedBy: { type: String, default: null, maxlength: 128 },
  reviewedAt: { type: Date, default: null },
  reviewReason: { type: String, default: null, maxlength: 1000 },
  history: { type: [historySchema], default: [] },
}, { timestamps: true, strict: 'throw', optimisticConcurrency: true, minimize: true });

schema.index({ tenantId: 1, programmeId: 1, status: 1, updatedAt: -1 }, { name: 'programme_organisation_tenant_status' });
schema.index({ tenantId: 1, programmeId: 1, organisationReference: 1 }, { unique: true, name: 'uniq_programme_organisation_reference' });

export default mongoose.models.ProgrammeOrganisation || mongoose.model('ProgrammeOrganisation', schema);
