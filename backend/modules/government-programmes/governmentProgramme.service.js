import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import { createAuditLog } from '../audit/audit.service.js';
import { assertActiveConsent } from '../consent/services/consentService.js';
import GovernmentProgramme from './models/GovernmentProgramme.js';
import ProgrammeOrganisation from './models/ProgrammeOrganisation.js';
import ProgrammeBeneficiary from './models/ProgrammeBeneficiary.js';
import ProgrammeApplication from './models/ProgrammeApplication.js';
import {
  EMYOOGA_OCCUPATIONAL_CATEGORIES,
  PDM_PILLARS,
  assertProgrammeApplicationTransition,
  normalizeProgrammeCode,
  requiredProgrammeText,
  validateApplicationInput,
  validateApplicationReview,
  validateBeneficiaryInput,
  validateFundingRequest,
  validateOrganisationInput,
  validatePolicyReview,
  validateProgrammeConfiguration,
} from './governmentProgramme.policy.js';

function domainError(message, code, statusCode = 400) {
  return Object.assign(new Error(message), { code, statusCode });
}

function contextOf(context = {}) {
  const tenantId = String(context.tenantId ?? '').trim().toLowerCase();
  const actorId = String(context.actorId ?? '').trim();
  if (!tenantId) throw domainError('A trusted tenant context is required.', 'PROGRAMME_TENANT_REQUIRED', 403);
  if (!actorId) throw domainError('An authenticated actor is required.', 'PROGRAMME_ACTOR_REQUIRED', 401);
  return {
    tenantId,
    actorId,
    requestId: context.requestId || null,
    correlationId: context.correlationId || context.requestId || null,
  };
}

function validateObjectId(value, field) {
  const normalized = String(value ?? '').trim();
  if (!mongoose.Types.ObjectId.isValid(normalized)) throw domainError(`${field} is invalid.`, 'PROGRAMME_RESOURCE_ID_INVALID', 400);
  return normalized;
}

async function writeAudit(ctx, action, data, session) {
  await createAuditLog({
    tenantId: ctx.tenantId,
    actorId: ctx.actorId,
    action,
    data,
    requestId: ctx.requestId,
    correlationId: ctx.correlationId,
    session,
  });
}

async function withProgrammeTransaction(operation) {
  const session = await mongoose.startSession();
  try {
    let result;
    await session.withTransaction(async () => {
      result = await operation(session);
    });
    return result;
  } catch (error) {
    if (/Transaction numbers are only allowed|replica set|mongos/i.test(String(error?.message || ''))) {
      throw domainError('Programme changes require a transaction-capable MongoDB deployment; no non-transactional fallback was attempted.', 'PROGRAMME_TRANSACTION_SUPPORT_REQUIRED', 503);
    }
    throw error;
  } finally {
    await session.endSession();
  }
}

function historyEntry(fromStatus, toStatus, actorId, action, reason = null) {
  return { fromStatus, toStatus, actorId, action, reason, at: new Date() };
}

async function findProgramme(ctx, programmeCodeValue, session = null) {
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const query = GovernmentProgramme.findOne({ tenantId: ctx.tenantId, programmeCode });
  if (session) query.session(session);
  const programme = await query;
  if (!programme) throw domainError('The programme is not configured for this institution.', 'PROGRAMME_NOT_FOUND', 404);
  return programme;
}

async function requireActiveProgramme(ctx, programmeCode, session = null) {
  const programme = await findProgramme(ctx, programmeCode, session);
  if (programme.status !== 'ACTIVE' || programme.policy?.reviewStatus !== 'VERIFIED') {
    throw domainError('This programme is not active. Current official policy references and external authority evidence must be reviewed before participant operations are enabled.', 'PROGRAMME_NOT_ACTIVE', 409);
  }
  return programme;
}

function toProgrammeDTO(programme) {
  return {
    id: String(programme._id),
    programmeCode: programme.programmeCode,
    name: programme.name,
    sponsoringInstitution: programme.sponsoringInstitution,
    responsibleImplementingAgency: programme.responsibleImplementingAgency,
    objectives: programme.objectives,
    geographicalCoverage: programme.geographicalCoverage,
    policy: {
      reference: programme.policy.reference,
      version: programme.policy.version,
      effectiveAt: programme.policy.effectiveAt,
      documentReference: programme.policy.documentReference,
      reviewStatus: programme.policy.reviewStatus,
      reviewedAt: programme.policy.reviewedAt,
      reviewReason: programme.policy.reviewReason,
    },
    status: programme.status,
    activationEvidenceRecorded: Boolean(programme.activationEvidenceReference),
    version: programme.version,
    createdAt: programme.createdAt,
    updatedAt: programme.updatedAt,
  };
}

function toOrganisationDTO(record) {
  return {
    id: String(record._id),
    organisationReference: record.organisationReference,
    programmeCode: record.programmeCode,
    organisationType: record.organisationType,
    legalName: record.legalName,
    registrationReference: record.registrationReference,
    districtCode: record.districtCode,
    parishCode: record.parishCode,
    membershipCount: record.membershipCount,
    evidenceReferences: record.evidenceReferences,
    status: record.status,
    reviewedAt: record.reviewedAt,
    reviewReason: record.reviewReason,
    createdAt: record.createdAt,
  };
}

function toBeneficiaryDTO(record) {
  return {
    id: String(record._id),
    beneficiaryReference: record.beneficiaryReference,
    programmeCode: record.programmeCode,
    subjectReference: record.subjectReference,
    beneficiaryType: record.beneficiaryType,
    occupationalCategory: record.occupationalCategory,
    districtCode: record.districtCode,
    parishCode: record.parishCode,
    consentReference: record.consentReference,
    status: record.status,
    reviewedAt: record.reviewedAt,
    reviewReason: record.reviewReason,
    createdAt: record.createdAt,
  };
}

async function assertApplicationEligibilitySnapshot(record, ctx, session) {
  const programme = await requireActiveProgramme(ctx, record.programmeCode, session);
  if (record.policyReference !== programme.policy.reference || record.policyVersion !== programme.policy.version) {
    throw domainError(
      'The application policy snapshot is no longer current. Reassess it under the active programme policy before approval or funding request.',
      'PROGRAMME_APPLICATION_POLICY_SNAPSHOT_STALE',
      409,
    );
  }

  if (record.applicantType === 'HOUSEHOLD') {
    const beneficiary = await ProgrammeBeneficiary.findOne({
      tenantId: ctx.tenantId,
      programmeId: record.programmeId,
      subjectReference: record.applicantReference,
      status: 'VERIFIED',
    }).session(session);
    if (!beneficiary) {
      throw domainError(
        'The household applicant no longer has a verified programme beneficiary record.',
        'PROGRAMME_VERIFIED_BENEFICIARY_REQUIRED',
        409,
      );
    }
    return programme;
  }

  const organisation = record.organisationId
    ? await ProgrammeOrganisation.findOne({
      _id: record.organisationId,
      tenantId: ctx.tenantId,
      programmeId: record.programmeId,
      status: 'VERIFIED',
    }).session(session)
    : null;
  if (!organisation) {
    throw domainError(
      'The applicant organisation is no longer verified for this tenant and programme.',
      'PROGRAMME_VERIFIED_ORGANISATION_REQUIRED',
      409,
    );
  }
  if (record.applicantType === 'ENTERPRISE_GROUP' && organisation.organisationType !== 'ENTERPRISE_GROUP') {
    throw domainError('The verified applicant is not an enterprise group.', 'PROGRAMME_APPLICANT_ORGANISATION_TYPE_MISMATCH', 409);
  }
  if (record.programmeCode === 'EMYOOGA' && !['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'].includes(organisation.organisationType)) {
    throw domainError('The verified applicant is not an eligible Emyooga association or SACCO.', 'PROGRAMME_APPLICANT_ORGANISATION_TYPE_MISMATCH', 409);
  }
  return programme;
}

function toApplicationDTO(record) {
  return {
    id: String(record._id),
    applicationReference: record.applicationReference,
    programmeCode: record.programmeCode,
    applicationType: record.applicationType,
    applicantType: record.applicantType,
    applicantReference: record.applicantReference,
    organisationId: record.organisationId ? String(record.organisationId) : null,
    requestedAmountMinor: record.requestedAmountMinor,
    approvedAmountMinor: record.approvedAmountMinor,
    currency: record.currency,
    purpose: record.purpose,
    businessPlanReference: record.businessPlanReference,
    eligibilityStatus: record.eligibilityStatus,
    policyReference: record.policyReference,
    policyVersion: record.policyVersion,
    status: record.status,
    reviewReason: record.reviewReason,
    fundingRequestReference: record.fundingRequestReference,
    fundingAuthority: record.fundingAuthority,
    version: record.version,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export async function getProgrammeCatalogue() {
  return {
    programmeCodes: ['PDM', 'EMYOOGA'],
    pdmPillars: PDM_PILLARS,
    emyoogaOccupationalCategories: EMYOOGA_OCCUPATIONAL_CATEGORIES,
    programmeOrganisationTypes: {
      PDM: ['PDM_SACCO', 'ENTERPRISE_GROUP', 'COMMUNITY_GROUP', 'COOPERATIVE'],
      EMYOOGA: ['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'],
    },
    applicationTypes: { PDM: ['PRF_FINANCING_REQUEST'], EMYOOGA: ['SEED_CAPITAL_REQUEST'] },
    financialExecution: 'DISABLED_NON_POSTING_WORKFLOW',
    governmentInteroperability: 'CONTRACT_AND_APPROVAL_REQUIRED',
    policyNotice: 'Seed values are configurable references from the supplied implementation brief. Current official programme policy must be reviewed and recorded before activation.',
  };
}

export async function createProgramme(payload = {}, context = {}) {
  const ctx = contextOf(context);
  const input = validateProgrammeConfiguration(payload);
  return withProgrammeTransaction(async (session) => {
    const duplicate = await GovernmentProgramme.findOne({ tenantId: ctx.tenantId, programmeCode: input.programmeCode }).session(session);
    if (duplicate) throw domainError('This institution already has a programme record for the selected programme code.', 'PROGRAMME_ALREADY_EXISTS', 409);
    const programme = new GovernmentProgramme({
      programmeCode: input.programmeCode,
      name: input.name,
      sponsoringInstitution: input.sponsoringInstitution,
      responsibleImplementingAgency: input.responsibleImplementingAgency,
      objectives: input.objectives,
      geographicalCoverage: input.geographicalCoverage,
      tenantId: ctx.tenantId,
      status: 'DRAFT',
      policy: {
        reference: input.policyReference,
        version: input.policyVersion,
        effectiveAt: input.policyEffectiveAt,
        documentReference: input.policyDocumentReference,
        reviewStatus: 'PENDING',
      },
      version: 1,
      createdBy: ctx.actorId,
      updatedBy: ctx.actorId,
      history: [historyEntry(null, 'DRAFT', ctx.actorId, 'PROGRAMME_CREATED')],
    });
    await programme.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.DRAFT_CREATED', { programmeId: String(programme._id), programmeCode: programme.programmeCode, policyVersion: programme.policy.version }, session);
    return toProgrammeDTO(programme);
  });
}

export async function listProgrammes(context = {}) {
  const ctx = contextOf(context);
  const rows = await GovernmentProgramme.find({ tenantId: ctx.tenantId }).sort({ programmeCode: 1 }).limit(50).lean();
  return rows.map((row) => toProgrammeDTO(row));
}

export async function reviewProgrammePolicy(programmeCode, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const review = validatePolicyReview(payload);
  return withProgrammeTransaction(async (session) => {
    const programme = await findProgramme(ctx, programmeCode, session);
    if (programme.createdBy === ctx.actorId) throw domainError('The programme creator cannot independently review its policy source.', 'PROGRAMME_POLICY_SELF_REVIEW_FORBIDDEN', 403);
    if (programme.status !== 'DRAFT' || programme.policy.reviewStatus !== 'PENDING') throw domainError('Only a draft programme with pending policy review can be reviewed.', 'PROGRAMME_POLICY_REVIEW_STATE_INVALID', 409);
    programme.policy.reviewStatus = review.decision;
    programme.policy.reviewedBy = ctx.actorId;
    programme.policy.reviewedAt = new Date();
    programme.policy.reviewReason = review.reason;
    programme.policy.sourceReviewed = review.officialSourceReviewed;
    programme.policy.issuerConfirmed = review.issuerConfirmed;
    programme.policy.effectiveDateConfirmed = review.effectiveDateConfirmed;
    programme.version += 1;
    programme.updatedBy = ctx.actorId;
    programme.history.push(historyEntry('DRAFT', 'DRAFT', ctx.actorId, `POLICY_${review.decision}`, review.reason));
    await programme.save({ session });
    await writeAudit(ctx, `GOVERNMENT_PROGRAMME.POLICY_${review.decision}`, { programmeId: String(programme._id), programmeCode: programme.programmeCode, policyReference: programme.policy.reference, policyVersion: programme.policy.version, sourceReviewed: programme.policy.sourceReviewed, issuerConfirmed: programme.policy.issuerConfirmed, effectiveDateConfirmed: programme.policy.effectiveDateConfirmed }, session);
    return toProgrammeDTO(programme);
  });
}

export async function activateProgramme(programmeCode, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const authorityName = requiredProgrammeText(payload.authorityName, 'External authority name', { min: 2, max: 180 });
  const evidenceReference = requiredProgrammeText(payload.externalApprovalReference, 'External approval evidence reference', { min: 3, max: 240 });
  if (String(process.env.TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED || '').trim().toLowerCase() !== 'true') {
    throw domainError('External programme approval verification is disabled. No programme may be activated from a source-only deployment.', 'PROGRAMME_EXTERNAL_APPROVAL_GATE_CLOSED', 503);
  }
  return withProgrammeTransaction(async (session) => {
    const programme = await findProgramme(ctx, programmeCode, session);
    if (programme.status !== 'DRAFT' || programme.policy.reviewStatus !== 'VERIFIED') throw domainError('Programme activation requires an independently reviewed current policy reference.', 'PROGRAMME_ACTIVATION_POLICY_REVIEW_REQUIRED', 409);
    if (programme.createdBy === ctx.actorId || programme.policy.reviewedBy === ctx.actorId) throw domainError('Programme creator and policy reviewer cannot activate the programme.', 'PROGRAMME_ACTIVATION_SEPARATION_OF_DUTIES', 403);
    programme.status = 'ACTIVE';
    programme.activationEvidenceReference = evidenceReference;
    programme.activationAuthority = authorityName;
    programme.activatedBy = ctx.actorId;
    programme.activatedAt = new Date();
    programme.updatedBy = ctx.actorId;
    programme.version += 1;
    programme.history.push(historyEntry('DRAFT', 'ACTIVE', ctx.actorId, 'PROGRAMME_ACTIVATED_WITH_RECORDED_EXTERNAL_EVIDENCE'));
    await programme.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.ACTIVATED', { programmeId: String(programme._id), programmeCode: programme.programmeCode, authorityName, externalApprovalReference: evidenceReference, evidenceRecordedNotIndependentlyAuthenticated: true }, session);
    return toProgrammeDTO(programme);
  });
}

export async function createOrganisation(programmeCodeValue, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const input = validateOrganisationInput(programmeCode, payload);
  return withProgrammeTransaction(async (session) => {
    const programme = await requireActiveProgramme(ctx, programmeCode, session);
    const record = new ProgrammeOrganisation({
      ...input,
      tenantId: ctx.tenantId,
      programmeId: programme._id,
      programmeCode,
      organisationReference: `ORG-${randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase()}`,
      status: 'DRAFT',
      createdBy: ctx.actorId,
      history: [historyEntry(null, 'DRAFT', ctx.actorId, 'ORGANISATION_DRAFT_CREATED')],
    });
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.ORGANISATION_DRAFT_CREATED', { programmeCode, organisationId: String(record._id), organisationReference: record.organisationReference, organisationType: record.organisationType }, session);
    return toOrganisationDTO(record);
  });
}

export async function listOrganisations(programmeCodeValue, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const programme = await findProgramme(ctx, programmeCode);
  const rows = await ProgrammeOrganisation.find({ tenantId: ctx.tenantId, programmeId: programme._id }).sort({ updatedAt: -1 }).limit(100).lean();
  return rows.map(toOrganisationDTO);
}

export async function submitOrganisation(organisationId, context = {}) {
  const ctx = contextOf(context);
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeOrganisation.findOne({ _id: validateObjectId(organisationId, 'organisationId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme organisation was not found in this tenant.', 'PROGRAMME_ORGANISATION_NOT_FOUND', 404);
    await requireActiveProgramme(ctx, record.programmeCode, session);
    if (record.status !== 'DRAFT') throw domainError('Only a draft organisation may be submitted for verification.', 'PROGRAMME_ORGANISATION_SUBMIT_STATE_INVALID', 409);
    const fromStatus = record.status;
    record.status = 'SUBMITTED';
    record.history.push(historyEntry(fromStatus, record.status, ctx.actorId, 'ORGANISATION_SUBMITTED'));
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.ORGANISATION_SUBMITTED', { organisationId: String(record._id), organisationReference: record.organisationReference, programmeCode: record.programmeCode }, session);
    return toOrganisationDTO(record);
  });
}

export async function reviewOrganisation(organisationId, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const decision = String(payload.decision ?? '').trim().toUpperCase();
  if (!['VERIFIED', 'REJECTED'].includes(decision)) throw domainError('Organisation review decision must be VERIFIED or REJECTED.', 'PROGRAMME_ORGANISATION_DECISION_INVALID');
  const reason = payload.reason ? requiredProgrammeText(payload.reason, 'Organisation review reason', { max: 1000 }) : null;
  if (decision === 'REJECTED' && !reason) throw domainError('A reason is required when rejecting an organisation.', 'PROGRAMME_ORGANISATION_REJECTION_REASON_REQUIRED');
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeOrganisation.findOne({ _id: validateObjectId(organisationId, 'organisationId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme organisation was not found in this tenant.', 'PROGRAMME_ORGANISATION_NOT_FOUND', 404);
    if (record.createdBy === ctx.actorId) throw domainError('The organisation creator cannot review their own organisation.', 'PROGRAMME_ORGANISATION_SELF_REVIEW_FORBIDDEN', 403);
    if (record.status !== 'SUBMITTED') throw domainError('Only submitted organisations may be reviewed.', 'PROGRAMME_ORGANISATION_REVIEW_STATE_INVALID', 409);
    record.status = decision;
    record.reviewedBy = ctx.actorId;
    record.reviewedAt = new Date();
    record.reviewReason = reason;
    record.history.push(historyEntry('SUBMITTED', decision, ctx.actorId, `ORGANISATION_${decision}`, reason));
    await record.save({ session });
    await writeAudit(ctx, `GOVERNMENT_PROGRAMME.ORGANISATION_${decision}`, { organisationId: String(record._id), programmeCode: record.programmeCode, reasonProvided: Boolean(reason) }, session);
    return toOrganisationDTO(record);
  });
}

export async function createBeneficiary(programmeCodeValue, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const input = validateBeneficiaryInput(payload);
  if (programmeCode === 'EMYOOGA' && input.occupationalCategory && !EMYOOGA_OCCUPATIONAL_CATEGORIES.includes(input.occupationalCategory)) {
    throw domainError('Occupational category is not in the current reference catalogue. Add or amend categories only through an approved programme policy update.', 'PROGRAMME_EMYOOGA_CATEGORY_NOT_CONFIGURED', 422);
  }
  return withProgrammeTransaction(async (session) => {
    const programme = await requireActiveProgramme(ctx, programmeCode, session);
    const consent = await assertActiveConsent({
      consentId: validateObjectId(input.consentReference, 'consentReference'),
      tenantId: ctx.tenantId,
      purpose: 'GOVERNMENT_PROGRAMME_PARTICIPATION',
      recipient: 'TITech Community Capital',
      requiredCategories: ['PROGRAMME_PARTICIPATION'],
      session,
    });
    if (consent.subjectType !== 'MEMBER' || consent.subjectId !== input.subjectReference) {
      throw domainError('Programme participation consent must be active for the exact TITech member reference being enrolled.', 'PROGRAMME_CONSENT_SUBJECT_MISMATCH', 403);
    }
    const record = new ProgrammeBeneficiary({
      ...input,
      tenantId: ctx.tenantId,
      programmeId: programme._id,
      programmeCode,
      beneficiaryReference: `BEN-${randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase()}`,
      status: 'PENDING_VERIFICATION',
      createdBy: ctx.actorId,
      history: [historyEntry(null, 'PENDING_VERIFICATION', ctx.actorId, 'BENEFICIARY_REGISTERED')],
    });
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.BENEFICIARY_REGISTERED_PENDING_VERIFICATION', { programmeCode, beneficiaryId: String(record._id), beneficiaryReference: record.beneficiaryReference, consentReference: record.consentReference, consentPurpose: record.consentPurpose }, session);
    return toBeneficiaryDTO(record);
  });
}

export async function listBeneficiaries(programmeCodeValue, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const programme = await findProgramme(ctx, programmeCode);
  const rows = await ProgrammeBeneficiary.find({ tenantId: ctx.tenantId, programmeId: programme._id }).sort({ updatedAt: -1 }).limit(100).lean();
  return rows.map(toBeneficiaryDTO);
}

export async function reviewBeneficiary(beneficiaryId, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const decision = String(payload.decision ?? '').trim().toUpperCase();
  if (!['VERIFIED', 'REJECTED'].includes(decision)) throw domainError('Beneficiary review decision must be VERIFIED or REJECTED.', 'PROGRAMME_BENEFICIARY_DECISION_INVALID');
  const reason = payload.reason ? requiredProgrammeText(payload.reason, 'Beneficiary review reason', { max: 1000 }) : null;
  if (decision === 'REJECTED' && !reason) throw domainError('A reason is required when rejecting a beneficiary record.', 'PROGRAMME_BENEFICIARY_REJECTION_REASON_REQUIRED');
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeBeneficiary.findOne({ _id: validateObjectId(beneficiaryId, 'beneficiaryId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme beneficiary was not found in this tenant.', 'PROGRAMME_BENEFICIARY_NOT_FOUND', 404);
    if (record.createdBy === ctx.actorId) throw domainError('The beneficiary creator cannot verify their own beneficiary record.', 'PROGRAMME_BENEFICIARY_SELF_REVIEW_FORBIDDEN', 403);
    if (record.status !== 'PENDING_VERIFICATION') throw domainError('Only pending beneficiary records may be reviewed.', 'PROGRAMME_BENEFICIARY_REVIEW_STATE_INVALID', 409);
    record.status = decision;
    record.reviewedBy = ctx.actorId;
    record.reviewedAt = new Date();
    record.reviewReason = reason;
    record.history.push(historyEntry('PENDING_VERIFICATION', decision, ctx.actorId, `BENEFICIARY_${decision}`, reason));
    await record.save({ session });
    await writeAudit(ctx, `GOVERNMENT_PROGRAMME.BENEFICIARY_${decision}`, { beneficiaryId: String(record._id), beneficiaryReference: record.beneficiaryReference, programmeCode: record.programmeCode, reasonProvided: Boolean(reason) }, session);
    return toBeneficiaryDTO(record);
  });
}

export async function createApplication(programmeCodeValue, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const input = validateApplicationInput(programmeCode, payload);
  return withProgrammeTransaction(async (session) => {
    const programme = await requireActiveProgramme(ctx, programmeCode, session);
    if (input.organisationId) {
      const organisation = await ProgrammeOrganisation.findOne({ _id: validateObjectId(input.organisationId, 'organisationId'), tenantId: ctx.tenantId, programmeId: programme._id, status: 'VERIFIED' }).session(session);
      if (!organisation) throw domainError('A verified organisation belonging to this tenant and programme is required.', 'PROGRAMME_VERIFIED_ORGANISATION_REQUIRED', 409);
      if (input.applicantType === 'ENTERPRISE_GROUP' && organisation.organisationType !== 'ENTERPRISE_GROUP') throw domainError('The selected organisation is not a verified enterprise group.', 'PROGRAMME_APPLICANT_ORGANISATION_TYPE_MISMATCH', 422);
      if (programmeCode === 'EMYOOGA' && !['EMYOOGA_ASSOCIATION', 'EMYOOGA_SACCO'].includes(organisation.organisationType)) throw domainError('Emyooga seed-capital applications must be associated with a verified Emyooga association or SACCO.', 'PROGRAMME_APPLICANT_ORGANISATION_TYPE_MISMATCH', 422);
    }
    const record = new ProgrammeApplication({
      ...input,
      tenantId: ctx.tenantId,
      programmeId: programme._id,
      programmeCode,
      organisationId: input.organisationId || null,
      applicationReference: `APP-${randomUUID().replaceAll('-', '').slice(0, 18).toUpperCase()}`,
      policyReference: programme.policy.reference,
      policyVersion: programme.policy.version,
      eligibilityStatus: 'PENDING_VERIFICATION',
      status: 'DRAFT',
      version: 1,
      createdBy: ctx.actorId,
      updatedBy: ctx.actorId,
      history: [historyEntry(null, 'DRAFT', ctx.actorId, 'APPLICATION_DRAFT_CREATED')],
    });
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.APPLICATION_DRAFT_CREATED', { applicationId: String(record._id), applicationReference: record.applicationReference, programmeCode, applicationType: record.applicationType, requestedAmountMinor: record.requestedAmountMinor, currency: record.currency, policyReference: record.policyReference, policyVersion: record.policyVersion }, session);
    return toApplicationDTO(record);
  });
}

export async function listApplications(programmeCodeValue, context = {}) {
  const ctx = contextOf(context);
  const programmeCode = normalizeProgrammeCode(programmeCodeValue);
  const programme = await findProgramme(ctx, programmeCode);
  const rows = await ProgrammeApplication.find({ tenantId: ctx.tenantId, programmeId: programme._id }).sort({ updatedAt: -1 }).limit(100).lean();
  return rows.map(toApplicationDTO);
}

export async function submitApplication(applicationId, context = {}) {
  const ctx = contextOf(context);
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeApplication.findOne({ _id: validateObjectId(applicationId, 'applicationId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme application was not found in this tenant.', 'PROGRAMME_APPLICATION_NOT_FOUND', 404);
    await requireActiveProgramme(ctx, record.programmeCode, session);
    if (record.status !== 'DRAFT') throw domainError('Only draft programme applications may be submitted.', 'PROGRAMME_APPLICATION_SUBMIT_STATE_INVALID', 409);
    if (record.applicantType === 'HOUSEHOLD') {
      const beneficiary = await ProgrammeBeneficiary.findOne({ tenantId: ctx.tenantId, programmeId: record.programmeId, subjectReference: record.applicantReference, status: 'VERIFIED' }).session(session);
      if (!beneficiary) throw domainError('The applicant household member must have a verified programme beneficiary record before submission.', 'PROGRAMME_VERIFIED_BENEFICIARY_REQUIRED', 409);
    } else {
      const organisation = record.organisationId
        ? await ProgrammeOrganisation.findOne({ _id: record.organisationId, tenantId: ctx.tenantId, programmeId: record.programmeId, status: 'VERIFIED' }).session(session)
        : null;
      if (!organisation) throw domainError('The applicant organisation must remain verified at submission time.', 'PROGRAMME_VERIFIED_ORGANISATION_REQUIRED', 409);
    }
    const { fromStatus, toStatus } = assertProgrammeApplicationTransition(record.status, 'SUBMITTED');
    record.status = toStatus;
    record.version += 1;
    record.updatedBy = ctx.actorId;
    record.history.push(historyEntry(fromStatus, record.status, ctx.actorId, 'APPLICATION_SUBMITTED'));
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.APPLICATION_SUBMITTED', { applicationId: String(record._id), applicationReference: record.applicationReference, programmeCode: record.programmeCode, version: record.version }, session);
    return toApplicationDTO(record);
  });
}

export async function reviewApplication(applicationId, payload = {}, context = {}) {
  const ctx = contextOf(context);
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeApplication.findOne({ _id: validateObjectId(applicationId, 'applicationId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme application was not found in this tenant.', 'PROGRAMME_APPLICATION_NOT_FOUND', 404);
    if (record.createdBy === ctx.actorId) throw domainError('The application creator cannot approve or reject their own application.', 'PROGRAMME_APPLICATION_SELF_REVIEW_FORBIDDEN', 403);
    if (record.status !== 'SUBMITTED') throw domainError('Only submitted programme applications may be reviewed.', 'PROGRAMME_APPLICATION_REVIEW_STATE_INVALID', 409);
    const review = validateApplicationReview(payload, record.requestedAmountMinor);
    const nextStatus = review.decision === 'APPROVED' ? 'APPROVED_AWAITING_FUNDING' : 'REJECTED';
    const { fromStatus, toStatus } = assertProgrammeApplicationTransition(record.status, nextStatus);
    if (review.decision === 'APPROVED') await assertApplicationEligibilitySnapshot(record, ctx, session);
    record.status = toStatus;
    record.eligibilityStatus = review.decision === 'APPROVED' ? 'VERIFIED' : 'NOT_ELIGIBLE';
    record.approvedAmountMinor = review.approvedAmountMinor;
    record.reviewerId = ctx.actorId;
    record.reviewedAt = new Date();
    record.reviewReason = review.reason;
    record.reviewAttestations = {
      eligibilityEvidenceVerified: review.decision === 'APPROVED' && payload.eligibilityEvidenceVerified === true,
      governanceEvidenceVerified: review.decision === 'APPROVED' && payload.governanceEvidenceVerified === true,
      financialAssessmentCompleted: review.decision === 'APPROVED' && payload.financialAssessmentCompleted === true,
    };
    record.version += 1;
    record.updatedBy = ctx.actorId;
    record.history.push(historyEntry(fromStatus, record.status, ctx.actorId, `APPLICATION_${review.decision}`, review.reason));
    await record.save({ session });
    await writeAudit(ctx, `GOVERNMENT_PROGRAMME.APPLICATION_${review.decision}`, { applicationId: String(record._id), applicationReference: record.applicationReference, programmeCode: record.programmeCode, approvedAmountMinor: record.approvedAmountMinor, currency: record.currency, reasonProvided: Boolean(review.reason), financialPosting: 'NONE' }, session);
    return toApplicationDTO(record);
  });
}

export async function requestApplicationFunding(applicationId, payload = {}, context = {}) {
  const ctx = contextOf(context);
  const request = validateFundingRequest(payload);
  return withProgrammeTransaction(async (session) => {
    const record = await ProgrammeApplication.findOne({ _id: validateObjectId(applicationId, 'applicationId'), tenantId: ctx.tenantId }).session(session);
    if (!record) throw domainError('Programme application was not found in this tenant.', 'PROGRAMME_APPLICATION_NOT_FOUND', 404);
    if (record.status !== 'APPROVED_AWAITING_FUNDING') throw domainError('Only approved applications awaiting funding can record a funding request.', 'PROGRAMME_FUNDING_REQUEST_STATE_INVALID', 409);
    if (record.reviewerId === ctx.actorId) throw domainError('The application approver cannot submit its funding request.', 'PROGRAMME_FUNDING_REQUEST_SEPARATION_OF_DUTIES', 403);
    if (record.eligibilityStatus !== 'VERIFIED' || !Number.isSafeInteger(record.approvedAmountMinor) || record.approvedAmountMinor < 1 || record.approvedAmountMinor > record.requestedAmountMinor) {
      throw domainError('The stored approval evidence or approved amount is incomplete or invalid.', 'PROGRAMME_APPROVAL_EVIDENCE_INVALID', 409);
    }
    if (record.reviewAttestations?.eligibilityEvidenceVerified !== true || record.reviewAttestations?.governanceEvidenceVerified !== true || record.reviewAttestations?.financialAssessmentCompleted !== true) {
      throw domainError('All mandatory approval attestations must remain present before recording a funding request.', 'PROGRAMME_APPLICATION_REVIEW_ATTESTATIONS_REQUIRED', 409);
    }
    await assertApplicationEligibilitySnapshot(record, ctx, session);
    const { fromStatus, toStatus } = assertProgrammeApplicationTransition(record.status, 'FUNDING_REQUESTED');
    record.status = toStatus;
    record.fundingRequestReference = request.fundingRequestReference;
    record.fundingAuthority = request.fundingAuthority;
    record.updatedBy = ctx.actorId;
    record.version += 1;
    record.history.push(historyEntry(fromStatus, toStatus, ctx.actorId, 'FUNDING_REQUEST_RECORDED'));
    await record.save({ session });
    await writeAudit(ctx, 'GOVERNMENT_PROGRAMME.FUNDING_REQUEST_RECORDED', { applicationId: String(record._id), applicationReference: record.applicationReference, programmeCode: record.programmeCode, fundingRequestReference: record.fundingRequestReference, fundingAuthority: record.fundingAuthority, financialPosting: 'NONE', fundingReceipt: 'NOT_ESTABLISHED' }, session);
    return toApplicationDTO(record);
  });
}

export async function getProgrammeSummary(context = {}) {
  const ctx = contextOf(context);
  const [programmeCount, activeProgrammes, organisationCount, beneficiaryCount, applicationCount, pendingApplications] = await Promise.all([
    GovernmentProgramme.countDocuments({ tenantId: ctx.tenantId }),
    GovernmentProgramme.countDocuments({ tenantId: ctx.tenantId, status: 'ACTIVE' }),
    ProgrammeOrganisation.countDocuments({ tenantId: ctx.tenantId }),
    ProgrammeBeneficiary.countDocuments({ tenantId: ctx.tenantId }),
    ProgrammeApplication.countDocuments({ tenantId: ctx.tenantId }),
    ProgrammeApplication.countDocuments({ tenantId: ctx.tenantId, status: { $in: ['SUBMITTED', 'APPROVED_AWAITING_FUNDING', 'FUNDING_REQUESTED'] } }),
  ]);
  return {
    programmeCount,
    activeProgrammes,
    organisationCount,
    beneficiaryCount,
    applicationCount,
    pendingApplications,
    fundingExecution: 'DISABLED',
    ledgerPosting: 'NOT_CONNECTED_IN_THIS_MODULE',
    lastCalculatedAt: new Date().toISOString(),
  };
}
