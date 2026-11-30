import * as service from '../services/agriculture.service.js';
import { resolveCanonicalTenantObjectId } from '../../../security/tenantObjectIdContext.js';

function actorId(req) {
  return String(req.user?.id || req.user?.userId || req.auth?.sub || req.auth?.userId || '');
}
function context(req) {
  return { tenantId: resolveCanonicalTenantObjectId(req, { code: 'AGRICULTURE_TENANT_CONTEXT_INVALID' }), actorId: actorId(req), requestId: req.requestId, correlationId: req.correlationId };
}
function idempotencyKey(req) { return req.get('Idempotency-Key') || req.get('X-Idempotency-Key'); }
function send(req, res, status, data) { return res.status(status).json({ success: true, ...data, requestId: req.requestId, correlationId: req.correlationId, timestamp: new Date().toISOString() }); }

export async function enableGroupAgriculture(req, res) { return send(req, res, 200, await service.enableGroupAgriculture({ ...context(req), groupId: req.params.groupId })); }
export async function createProducer(req, res) { const result = await service.createProducer({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function submitProducerOnboarding(req, res) { return send(req, res, 200, await service.submitProducerOnboarding({ ...context(req), producerId: req.params.producerId })); }
export async function resubmitProducerOnboarding(req, res) { return send(req, res, 200, await service.resubmitProducerOnboarding({ ...context(req), producerId: req.params.producerId })); }
export async function reviewProducerOnboarding(req, res) { return send(req, res, 200, await service.reviewProducerOnboarding({ ...context(req), producerId: req.params.producerId, data: req.body || {} })); }
export async function createFarm(req, res) { const result = await service.createFarm({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function verifyFarm(req, res) { return send(req, res, 200, await service.verifyFarm({ ...context(req), farmId: req.params.farmId, data: req.body || {} })); }
export async function createCommodity(req, res) { const result = await service.createCommodity({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function createProductionCycle(req, res) { const result = await service.createProductionCycle({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function recordProductionActivity(req, res) { const result = await service.recordProductionActivity({ ...context(req), productionCycleId: req.params.productionCycleId, idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function createBuyer(req, res) { const result = await service.createBuyer({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function reviewBuyer(req, res) { return send(req, res, 200, await service.reviewBuyer({ ...context(req), buyerId: req.params.buyerId, data: req.body || {} })); }
export async function createContract(req, res) { const result = await service.createOfftakeContract({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function createDelivery(req, res) { const result = await service.createDelivery({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function verifyDelivery(req, res) { return send(req, res, 200, await service.verifyDelivery({ ...context(req), deliveryId: req.params.deliveryId })); }
export async function createSettlement(req, res) { const result = await service.createSettlement({ ...context(req), idempotencyKey: idempotencyKey(req), data: req.body }); res.setHeader('X-Idempotent-Replay', String(result.replay)); return send(req, res, result.replay ? 200 : 201, result); }
export async function confirmSettlement(req, res) { return send(req, res, 200, await service.confirmSettlement({ ...context(req), settlementId: req.params.settlementId, idempotency: req.idempotency, data: req.body })); }
export async function producerFinancialHistory(req, res) { return send(req, res, 200, await service.getProducerFinancialHistory({ tenantId: resolveCanonicalTenantObjectId(req, { code: 'AGRICULTURE_TENANT_CONTEXT_INVALID' }), producerId: req.params.producerId })); }
export async function listResource(req, res) {
  const tenantId = resolveCanonicalTenantObjectId(req, { code: 'AGRICULTURE_TENANT_CONTEXT_INVALID' });
  const resource = req.params.resource;
  const limit = req.query.limit;
  const [data, total] = await Promise.all([
    service.list({ tenantId, resource, limit }),
    service.countResource({ tenantId, resource }),
  ]);
  return send(req, res, 200, { data, total, limit: Math.min(Math.max(Number(limit) || 50, 1), 200) });
}
export function health(req, res) { return send(req, res, 200, { module: 'agriculture', status: 'UP', tenantScoped: true, financialMutations: 'canonical-financial-service' }); }
