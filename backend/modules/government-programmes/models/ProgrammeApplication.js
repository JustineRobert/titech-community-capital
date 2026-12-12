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
  applicationReference: { type: String, required: true, immutable: true, maxlength: 64 },
  applicationType: { type: String, required: true, enum: ['PRF_FINANCING_REQUEST', 'SEED_CAPITAL_REQUEST'] },
  applicantType: { type: String, required: true, enum: ['HOUSEHOLD', 'ENTERPRISE_GROUP', 'EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'] },
  applicantReference: { type: String, required: true, trim: true, maxlength: 128 },
  organisationId: { type: Schema.Types.ObjectId, default: null },
  requestedAmountMinor: { type: Number, required: true, min: 1, validate: Number.isSafeInteger },
  currency: { type: String, required: true, enum: ['UGX'], default: 'UGX' },
  purpose: { type: String, required: true, trim: true, maxlength: 1200 },
  businessPlanReference: { type: String, required: true, trim: true, maxlength: 240 },
  evidenceReferences: { type: [String], default: [], validate: (items) => items.length <= 30 },
  policyReference: { type: String, required: true, trim: true, maxlength: 160 },
  policyVersion: { type: String, required: true, trim: true, maxlength: 80 },
  eligibilityStatus: { type: String, required: true, enum: ['PENDING_VERIFICATION', 'VERIFIED', 'NOT_ELIGIBLE'], default: 'PENDING_VERIFICATION' },
  status: { type: String, required: true, enum: ['DRAFT', 'SUBMITTED', 'APPROVED_AWAITING_FUNDING', 'FUNDING_REQUESTED', 'REJECTED', 'CANCELLED'], default: 'DRAFT', index: true },
  approvedAmountMinor: { type: Number, default: null, min: 1, validate: (value) => value === null || Number.isSafeInteger(value) },
  reviewerId: { type: String, default: null, maxlength: 128 },
  reviewedAt: { type: Date, default: null },
  reviewReason: { type: String, default: null, maxlength: 1000 },
  reviewAttestations: {
    eligibilityEvidenceVerified: { type: Boolean, default: false },
    governanceEvidenceVerified: { type: Boolean, default: false },
    financialAssessmentCompleted: { type: Boolean, default: false },
  },
  fundingRequestReference: { type: String, default: null, maxlength: 180 },
  fundingAuthority: { type: String, default: null, maxlength: 180 },
  createdBy: { type: String, required: true, immutable: true, maxlength: 128 },
  updatedBy: { type: String, required: true, maxlength: 128 },
  version: { type: Number, required: true, default: 1, min: 1 },
  history: { type: [historySchema], default: [] },
}, { timestamps: true, strict: 'throw', optimisticConcurrency: true, minimize: true });

schema.index({ tenantId: 1, programmeId: 1, status: 1, updatedAt: -1 }, { name: 'programme_application_tenant_status' });
schema.index({ tenantId: 1, applicationReference: 1 }, { unique: true, name: 'uniq_programme_application_reference' });
schema.index({ tenantId: 1, programmeId: 1, applicantReference: 1, applicationType: 1 }, { name: 'programme_application_applicant_lookup' });

export default mongoose.models.ProgrammeApplication || mongoose.model('ProgrammeApplication', schema);
