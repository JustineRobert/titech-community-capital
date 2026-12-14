import * as service from './governmentProgramme.service.js';
import { capabilityEnabled } from '../../middleware/capabilityFeatureFlag.js';
import { resolveCanonicalTenantObjectId } from '../../security/tenantObjectIdContext.js';

function context(req) {
  return {
    tenantId: resolveCanonicalTenantObjectId(req, { code: 'PROGRAMME_TENANT_CONTEXT_INVALID' }),
    actorId: req.user?.id || req.user?._id || req.auth?.userId || req.auth?.sub,
    requestId: req.requestId,
    correlationId: req.correlationId,
  };
}

function send(res, req, status, data) {
  return res.status(status).json({ success: true, data, requestId: req.requestId, correlationId: req.correlationId, timestamp: new Date().toISOString() });
}

function fail(res, req, error) {
  const status = Number.isInteger(error?.statusCode) ? error.statusCode : 500;
  if (status >= 500) {
    return res.status(status).json({
      success: false,
      error: { code: error?.code || 'PROGRAMME_OPERATION_FAILED', message: status === 500 ? 'The programme operation could not be completed.' : error.message },
      requestId: req.requestId,
      correlationId: req.correlationId,
    });
  }
  return res.status(status).json({ success: false, error: { code: error?.code || 'PROGRAMME_REQUEST_INVALID', message: error.message }, requestId: req.requestId, correlationId: req.correlationId });
}

function endpoint(operation, status = 200) {
  return async (req, res) => {
    try {
      const data = await operation(req, context(req));
      return send(res, req, status, data);
    } catch (error) {
      return fail(res, req, error);
    }
  };
}

export const capabilities = endpoint(() => ({
  discoveryEnabled: true,
  operationsEnabled: capabilityEnabled('TITECH_GOVERNMENT_PROGRAMMES_ENABLED'),
  externalApprovalsVerified: capabilityEnabled('TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED'),
}));
export const catalogue = endpoint(() => service.getProgrammeCatalogue());
export const summary = endpoint((_req, ctx) => service.getProgrammeSummary(ctx));
export const listProgrammes = endpoint((_req, ctx) => service.listProgrammes(ctx));
export const createProgramme = endpoint((req, ctx) => service.createProgramme(req.body || {}, ctx), 201);
export const reviewProgrammePolicy = endpoint((req, ctx) => service.reviewProgrammePolicy(req.params.programmeCode, req.body || {}, ctx));
export const activateProgramme = endpoint((req, ctx) => service.activateProgramme(req.params.programmeCode, req.body || {}, ctx));
export const listOrganisations = endpoint((req, ctx) => service.listOrganisations(req.params.programmeCode, ctx));
export const createOrganisation = endpoint((req, ctx) => service.createOrganisation(req.params.programmeCode, req.body || {}, ctx), 201);
export const submitOrganisation = endpoint((req, ctx) => service.submitOrganisation(req.params.organisationId, ctx));
export const reviewOrganisation = endpoint((req, ctx) => service.reviewOrganisation(req.params.organisationId, req.body || {}, ctx));
export const listBeneficiaries = endpoint((req, ctx) => service.listBeneficiaries(req.params.programmeCode, ctx));
export const createBeneficiary = endpoint((req, ctx) => service.createBeneficiary(req.params.programmeCode, req.body || {}, ctx), 201);
export const reviewBeneficiary = endpoint((req, ctx) => service.reviewBeneficiary(req.params.beneficiaryId, req.body || {}, ctx));
export const listApplications = endpoint((req, ctx) => service.listApplications(req.params.programmeCode, ctx));
export const createApplication = endpoint((req, ctx) => service.createApplication(req.params.programmeCode, req.body || {}, ctx), 201);
export const submitApplication = endpoint((req, ctx) => service.submitApplication(req.params.applicationId, ctx));
export const reviewApplication = endpoint((req, ctx) => service.reviewApplication(req.params.applicationId, req.body || {}, ctx));
export const requestApplicationFunding = endpoint((req, ctx) => service.requestApplicationFunding(req.params.applicationId, req.body || {}, ctx));
