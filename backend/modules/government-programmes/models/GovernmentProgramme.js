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

const policySchema = new Schema({
  reference: { type: String, required: true, trim: true, maxlength: 160 },
  version: { type: String, required: true, trim: true, maxlength: 80 },
  effectiveAt: { type: Date, required: true },
  documentReference: { type: String, required: true, trim: true, maxlength: 240 },
  reviewStatus: { type: String, enum: ['PENDING', 'VERIFIED', 'REJECTED'], default: 'PENDING', required: true },
  reviewedBy: { type: String, default: null, maxlength: 128 },
  reviewedAt: { type: Date, default: null },
  reviewReason: { type: String, default: null, maxlength: 1000 },
  sourceReviewed: { type: Boolean, default: false },
  issuerConfirmed: { type: Boolean, default: false },
  effectiveDateConfirmed: { type: Boolean, default: false },
}, { _id: false, strict: 'throw' });

const schema = new Schema({
  tenantId: { type: String, required: true, immutable: true, trim: true, lowercase: true, maxlength: 100, index: true },
  programmeCode: { type: String, required: true, immutable: true, enum: ['PDM', 'EMYOOGA'], trim: true },
  name: { type: String, required: true, trim: true, maxlength: 160 },
  sponsoringInstitution: { type: String, required: true, trim: true, maxlength: 180 },
  responsibleImplementingAgency: { type: String, required: true, trim: true, maxlength: 180 },
  objectives: { type: String, required: true, trim: true, maxlength: 1800 },
  geographicalCoverage: { type: [String], default: [], validate: (items) => items.length <= 250 },
  policy: { type: policySchema, required: true },
  status: { type: String, enum: ['DRAFT', 'ACTIVE', 'SUSPENDED', 'CLOSED'], default: 'DRAFT', required: true, index: true },
  activationEvidenceReference: { type: String, default: null, maxlength: 240 },
  activationAuthority: { type: String, default: null, maxlength: 180 },
  activatedBy: { type: String, default: null, maxlength: 128 },
  activatedAt: { type: Date, default: null },
  version: { type: Number, required: true, default: 1, min: 1 },
  createdBy: { type: String, required: true, immutable: true, maxlength: 128 },
  updatedBy: { type: String, required: true, maxlength: 128 },
  history: { type: [historySchema], default: [] },
}, { timestamps: true, strict: 'throw', optimisticConcurrency: true, minimize: true });

schema.index({ tenantId: 1, programmeCode: 1 }, { unique: true, name: 'uniq_government_programme_tenant_code' });
schema.index({ tenantId: 1, status: 1, updatedAt: -1 }, { name: 'government_programme_tenant_status_updated' });

export default mongoose.models.GovernmentProgramme || mongoose.model('GovernmentProgramme', schema);
