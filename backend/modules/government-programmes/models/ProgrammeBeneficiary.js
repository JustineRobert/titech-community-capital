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
  beneficiaryReference: { type: String, required: true, immutable: true, maxlength: 64 },
  subjectReference: { type: String, required: true, trim: true, maxlength: 128 },
  beneficiaryType: { type: String, required: true, trim: true, uppercase: true, maxlength: 60 },
  occupationalCategory: { type: String, default: null, trim: true, uppercase: true, maxlength: 80 },
  districtCode: { type: String, default: null, trim: true, uppercase: true, maxlength: 80 },
  parishCode: { type: String, default: null, trim: true, uppercase: true, maxlength: 80 },
  consentReference: { type: String, required: true, trim: true, maxlength: 160 },
  consentPurpose: { type: String, required: true, default: 'GOVERNMENT_PROGRAMME_PARTICIPATION', enum: ['GOVERNMENT_PROGRAMME_PARTICIPATION'] },
  identityEvidenceReference: { type: String, default: null, trim: true, maxlength: 240 },
  status: { type: String, enum: ['PENDING_VERIFICATION', 'VERIFIED', 'REJECTED'], default: 'PENDING_VERIFICATION', required: true, index: true },
  createdBy: { type: String, required: true, immutable: true, maxlength: 128 },
  reviewedBy: { type: String, default: null, maxlength: 128 },
  reviewedAt: { type: Date, default: null },
  reviewReason: { type: String, default: null, maxlength: 1000 },
  history: { type: [historySchema], default: [] },
}, { timestamps: true, strict: 'throw', optimisticConcurrency: true, minimize: true });

schema.index({ tenantId: 1, programmeId: 1, subjectReference: 1 }, { unique: true, name: 'uniq_programme_beneficiary_subject' });
schema.index({ tenantId: 1, programmeId: 1, beneficiaryReference: 1 }, { unique: true, name: 'uniq_programme_beneficiary_reference' });
schema.index({ tenantId: 1, programmeId: 1, status: 1, updatedAt: -1 }, { name: 'programme_beneficiary_tenant_status' });

export default mongoose.models.ProgrammeBeneficiary || mongoose.model('ProgrammeBeneficiary', schema);
