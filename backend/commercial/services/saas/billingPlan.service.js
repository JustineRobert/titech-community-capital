import { assertBillingCapability } from '../../config/billingRuntime.js';
import {
  BillingDomainError, assertDate, assertPlainObject, normalizeCurrency,
  normalizeMinorAmount, recordBillingAudit, requireActor, requireText, requireTransactionSession,
} from '../billing/billingDomain.utils.js';

export class BillingPlanService {
  constructor({ repository, runtime, audit, clock = () => new Date() } = {}) {
    if (!repository) throw new TypeError('BillingPlanService requires the canonical BillingRepository.');
    this.repository = repository;
    this.runtime = runtime || {};
    this.audit = audit;
    this.clock = clock;
  }

  async createDraft(input = {}, context = {}) {
    assertBillingCapability(this.runtime, 'planManagementEnabled');
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const code = requireText(input.code, 'code', 40).toUpperCase();
    const latest = await this.repository.findLatestPlanVersion(code, { session });
    const effectiveFrom = assertDate(input.effectiveFrom || this.clock(), 'effectiveFrom');
    const record = {
      code,
      version: Number(latest?.version || 0) + 1,
      name: requireText(input.name, 'name', 120),
      description: String(input.description || '').trim(),
      tier: requireText(input.tier, 'tier', 32).toUpperCase(),
      billingInterval: requireText(input.billingInterval, 'billingInterval', 24).toUpperCase(),
      currency: normalizeCurrency(input.currency),
      priceMinor: normalizeMinorAmount(input.priceMinor, { field: 'priceMinor' }),
      includedEntitlements: assertPlainObject(input.includedEntitlements || {}, 'includedEntitlements'),
      usagePricingSnapshot: assertPlainObject(input.usagePricingSnapshot || {}, 'usagePricingSnapshot'),
      trialPolicy: assertPlainObject(input.trialPolicy || { eligible: false }, 'trialPolicy'),
      status: 'DRAFT',
      isActive: false,
      isPublic: input.isPublic === true,
      effectiveFrom,
      effectiveUntil: input.effectiveUntil ? assertDate(input.effectiveUntil, 'effectiveUntil') : null,
      createdBy: actorId,
    };
    if (record.effectiveUntil && record.effectiveUntil <= effectiveFrom) {
      throw new BillingDomainError('BILLING_PLAN_EFFECTIVE_RANGE_INVALID', 'effectiveUntil must be later than effectiveFrom.');
    }
    const plan = await this.repository.createPlan(record, { session });
    await recordBillingAudit(this.audit, { action: 'BILLING_PLAN_DRAFT_CREATED', actorId, resourceType: 'BillingPlan', resourceId: String(plan._id), newState: 'DRAFT', reason: requireText(context.reason || 'New versioned commercial plan draft.', 'reason', 1000), occurredAt: this.clock() }, { session });
    return plan;
  }

  async approveAndActivate({ planId, reason } = {}, context = {}) {
    assertBillingCapability(this.runtime, 'planManagementEnabled');
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const normalizedReason = requireText(reason, 'reason', 1000);
    const previous = await this.repository.findPlanById(planId, { session });
    if (!previous) throw new BillingDomainError('BILLING_PLAN_NOT_FOUND', 'Billing plan was not found.', { statusCode: 404 });
    if (String(previous.createdBy) === actorId) throw new BillingDomainError('BILLING_MAKER_CHECKER_VIOLATION', 'The plan maker cannot approve their own plan.', { statusCode: 403 });
    if (previous.status !== 'DRAFT') throw new BillingDomainError('BILLING_PLAN_STATE_INVALID', 'Only a draft plan can be activated.');
    const plan = await this.repository.activatePlan(planId, { actorId, reason: normalizedReason, approvedAt: this.clock() }, { session });
    if (!plan) throw new BillingDomainError('BILLING_PLAN_CONCURRENT_CHANGE', 'The plan changed while approval was being processed.', { statusCode: 409 });
    await recordBillingAudit(this.audit, { action: 'BILLING_PLAN_ACTIVATED', actorId, resourceType: 'BillingPlan', resourceId: String(planId), previousState: 'DRAFT', newState: 'ACTIVE', reason: normalizedReason, occurredAt: this.clock() }, { session });
    return plan;
  }
}

export default BillingPlanService;
