import express from 'express';
import crypto from 'node:crypto';
import { requirePermission } from '../../middleware/platformPermissions.js';
import { capabilityEnabled, requireCapabilityFlag } from '../../middleware/capabilityFeatureFlag.js';
import * as controller from './governmentProgramme.controller.js';

const router = express.Router({ caseSensitive: false, strict: false });
const enabled = requireCapabilityFlag('TITECH_GOVERNMENT_PROGRAMMES_ENABLED');
const externalApprovalGate = requireCapabilityFlag('TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED');

router.use((req, res, next) => {
  req.requestId = req.requestId || req.get('X-Request-Id') || crypto.randomUUID();
  req.correlationId = req.correlationId || req.get('X-Correlation-Id') || req.requestId;
  res.setHeader('X-Request-Id', req.requestId);
  res.setHeader('X-Correlation-Id', req.correlationId);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return next();
});

// Discovery is deliberately read-only and independent of the operational
// feature flag. Authentication, tenant resolution and the granular read
// permission are still enforced by the canonical route mount and here.
router.get('/capabilities', requirePermission('programmes:read'), controller.capabilities);
router.get('/catalogue', requirePermission('programmes:read'), controller.catalogue);
router.get('/summary', requirePermission('programmes:read'), controller.summary);
router.get('/', requirePermission('programmes:read'), controller.listProgrammes);
router.post('/', enabled, requirePermission('programmes:manage'), controller.createProgramme);

router.post('/:programmeCode/policy-review', enabled, requirePermission('programmes:policy:review'), controller.reviewProgrammePolicy);
router.post('/:programmeCode/activate', enabled, externalApprovalGate, requirePermission('programmes:activate'), controller.activateProgramme);

router.get('/:programmeCode/organisations', enabled, requirePermission('programmes:read'), controller.listOrganisations);
router.post('/:programmeCode/organisations', enabled, requirePermission('programmes:organisation:create'), controller.createOrganisation);
router.post('/organisations/:organisationId/submit', enabled, requirePermission('programmes:organisation:submit'), controller.submitOrganisation);
router.post('/organisations/:organisationId/review', enabled, requirePermission('programmes:organisation:review'), controller.reviewOrganisation);

router.get('/:programmeCode/beneficiaries', enabled, requirePermission('programmes:read'), controller.listBeneficiaries);
router.post('/:programmeCode/beneficiaries', enabled, requirePermission('programmes:beneficiary:create'), controller.createBeneficiary);
router.post('/beneficiaries/:beneficiaryId/review', enabled, requirePermission('programmes:beneficiary:review'), controller.reviewBeneficiary);

router.get('/:programmeCode/applications', enabled, requirePermission('programmes:read'), controller.listApplications);
router.post('/:programmeCode/applications', enabled, requirePermission('programmes:application:create'), controller.createApplication);
router.post('/applications/:applicationId/submit', enabled, requirePermission('programmes:application:submit'), controller.submitApplication);
router.post('/applications/:applicationId/review', enabled, requirePermission('programmes:application:review'), controller.reviewApplication);
router.post('/applications/:applicationId/funding-request', enabled, requirePermission('programmes:application:funding-request'), controller.requestApplicationFunding);

export default router;
