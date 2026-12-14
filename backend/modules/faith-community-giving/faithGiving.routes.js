import express from 'express';
import { requirePermission } from '../../middleware/platformPermissions.js';
import { requireCapabilityFlag } from '../../middleware/capabilityFeatureFlag.js';
import {
  cancelPledge,
  closeCampaign,
  createCampaign,
  createExpenseRequest,
  createPledge,
  createPublicPledge,
  listCampaigns,
  listExpenseRequests,
  listPledges,
  pauseCampaign,
  publishCampaign,
  reviewCampaign,
  reviewExpenseRequest,
  submitCampaign,
  updateCampaign,
} from './faithGiving.controller.js';

const router = express.Router();
const enabled = requireCapabilityFlag('TITECH_FAITH_GIVING_ENABLED');

function requireIdempotencyKey(req, res, next) {
  const key = String(req.get('idempotency-key') || '').trim();
  if (!key || key.length > 128) {
    return res.status(400).json({ success: false, error: { code: 'IDEMPOTENCY_KEY_REQUIRED', message: 'A valid Idempotency-Key header is required.' }, requestId: req.requestId || null });
  }
  return next();
}

// Records a tenant-owned pledge only; it does not collect money or accept goods.
router.post('/public/:publicReference/pledges', requirePermission('faith-giving:pledge:create'), enabled, requireIdempotencyKey, createPublicPledge);

router.get('/', requirePermission('faith-giving:campaign:read'), enabled, listCampaigns);
router.post('/', requirePermission('faith-giving:campaign:create'), enabled, createCampaign);
router.patch('/:campaignId', requirePermission('faith-giving:campaign:create'), enabled, updateCampaign);
router.post('/:campaignId/submit', requirePermission('faith-giving:campaign:submit'), enabled, submitCampaign);
router.post('/:campaignId/review', requirePermission('faith-giving:campaign:review'), enabled, reviewCampaign);
router.post('/:campaignId/publish', requirePermission('faith-giving:campaign:publish'), enabled, publishCampaign);
router.post('/:campaignId/pause', requirePermission('faith-giving:campaign:manage'), enabled, pauseCampaign);
router.post('/:campaignId/close', requirePermission('faith-giving:campaign:manage'), enabled, closeCampaign);

router.get('/:campaignId/pledges', requirePermission('faith-giving:pledge:read'), enabled, listPledges);
router.post('/:campaignId/pledges', requirePermission('faith-giving:pledge:create'), enabled, requireIdempotencyKey, createPledge);
router.post('/:campaignId/pledges/:pledgeId/cancel', requirePermission('faith-giving:pledge:create'), enabled, cancelPledge);

router.get('/:campaignId/expenses', requirePermission('faith-giving:expense:read'), enabled, listExpenseRequests);
router.post('/:campaignId/expenses', requirePermission('faith-giving:expense:create'), enabled, createExpenseRequest);
router.post('/:campaignId/expenses/:expenseId/review', requirePermission('faith-giving:expense:review'), enabled, reviewExpenseRequest);

export default router;
