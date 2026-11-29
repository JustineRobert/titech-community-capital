import { assertBillingCapability } from '../../config/billingRuntime.js';
import {
  BillingDomainError, assertDate, assertPlainObject, normalizeCurrency,
  normalizeMinorAmount, minorAmountToMajorDecimal, recordBillingAudit, requireActor, requireTenant, requireText, requireTransactionSession,
} from '../billing/billingDomain.utils.js';

export const SUBSCRIPTION_TRANSITIONS = Object.freeze({
  PENDING: Object.freeze(['TRIALING', 'ACTIVE', 'CANCELLED']),
  TRIALING: Object.freeze(['ACTIVE', 'PAST_DUE', 'CANCELLED', 'EXPIRED']),
  ACTIVE: Object.freeze(['PAST_DUE', 'SUSPENDED', 'CANCELLED']),
  PAST_DUE: Object.freeze(['ACTIVE', 'SUSPENDED', 'CANCELLED']),
  SUSPENDED: Object.freeze(['ACTIVE', 'CANCELLED', 'EXPIRED']),
  CANCELLED: Object.freeze([]),
  EXPIRED: Object.freeze([]),
});

export class SubscriptionService {
  constructor({ repository, runtime, audit, clock = () => new Date() } = {}) {
    if (!repository) throw new TypeError('SubscriptionService requires the canonical BillingRepository.');
    this.repository = repository;
    this.runtime = runtime || {};
    this.audit = audit;
    this.clock = clock;
  }

  async create({ planId, idempotencyKey, trial = false } = {}, context = {}) {
    assertBillingCapability(this.runtime, 'lifecycleEnabled');
    const tenantId = requireTenant(context);
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const accountId = requireText(context.billingAccountId, 'authenticated billingAccountId', 128);
    const key = requireText(idempotencyKey, 'idempotencyKey', 255);
    if (typeof this.repository.findSubscriptionByIdempotencyKey === 'function') {
      const existing = await this.repository.findSubscriptionByIdempotencyKey(tenantId, key, { session });
      if (existing) {
        if (String(existing.planId) !== String(planId) || String(existing.billingAccountId) !== accountId) {
          throw new BillingDomainError('BILLING_SUBSCRIPTION_IDEMPOTENCY_CONFLICT', 'The subscription idempotency key was already used for different plan or billing-account terms.', { statusCode: 409 });
        }
        return existing;
      }
    }
    const approvedQuantity = context.approvedQuantity ?? 1;
    if (!Number.isSafeInteger(approvedQuantity) || approvedQuantity < 1) throw new BillingDomainError('BILLING_QUANTITY_INVALID', 'Server-approved quantity must be a positive safe integer.');
    const plan = await this.repository.findActivePlanById(planId, this.clock(), { session });
    if (!plan) throw new BillingDomainError('BILLING_PLAN_UNAVAILABLE', 'The selected plan is not approved and effective.', { statusCode: 409 });
    const startsAt = this.clock();
    const trialAllowed = plan.trialPolicy?.eligible === true;
    if (trial && !trialAllowed) throw new BillingDomainError('BILLING_TRIAL_NOT_ALLOWED', 'The selected plan does not permit a trial.');
    const trialEndsAt = trial
      ? assertDate(context.trialEndsAt, 'trialEndsAt')
      : null;
    if (trialEndsAt && trialEndsAt <= startsAt) throw new BillingDomainError('BILLING_TRIAL_RANGE_INVALID', 'trialEndsAt must be later than startDate.');
    const priceMinor = normalizeMinorAmount(String(plan.priceMinor), { field: 'plan.priceMinor' });
    const record = {
      tenantId,
      billingAccountId: accountId,
      planId: plan._id,
      planVersion: plan.version,
      planCode: plan.code,
      status: trial ? 'TRIALING' : 'PENDING',
      billingInterval: plan.billingInterval,
      currency: normalizeCurrency(plan.currency),
      unitAmountMinor: priceMinor,
      unitAmount: minorAmountToMajorDecimal(priceMinor, plan.currency),
      quantity: approvedQuantity,
      startDate: startsAt,
      trialStartsAt: trial ? startsAt : null,
      trialEndsAt,
      currentPeriodStart: trial ? startsAt : null,
      currentPeriodEnd: trialEndsAt,
      nextRenewalDate: trialEndsAt,
      cancelAtPeriodEnd: false,
      entitlementSnapshot: assertPlainObject(plan.includedEntitlements || {}, 'plan.includedEntitlements'),
      pricingSnapshot: { planId: String(plan._id), planCode: plan.code, planVersion: plan.version, currency: plan.currency, priceMinor, billingInterval: plan.billingInterval },
      idempotencyKey: key,
      stateHistory: [{ from: null, to: trial ? 'TRIALING' : 'PENDING', actorId, reason: 'Subscription created from an approved plan snapshot.', occurredAt: this.clock(), correlationId: context.correlationId || null }],
      createdBy: actorId,
    };
    let subscription;
    try {
      subscription = await this.repository.createSubscription(record, { session });
    } catch (error) {
      if (error?.code !== 11000 || typeof this.repository.findSubscriptionByIdempotencyKey !== 'function') throw error;
      const raced = await this.repository.findSubscriptionByIdempotencyKey(tenantId, key, { session });
      if (!raced || String(raced.planId) !== String(planId) || String(raced.billingAccountId) !== accountId) {
        throw new BillingDomainError('BILLING_SUBSCRIPTION_IDEMPOTENCY_CONFLICT', 'A concurrent request used this subscription idempotency key with different terms.', { statusCode: 409 });
      }
      return raced;
    }
    await recordBillingAudit(this.audit, { action: 'BILLING_SUBSCRIPTION_CREATED', actorId, tenantId, resourceType: 'Subscription', resourceId: String(subscription._id), newState: record.status, reason: 'Subscription created using approved versioned plan terms.', correlationId: context.correlationId || null, occurredAt: this.clock() }, { session });
    return subscription;
  }

  async transition({ subscriptionId, toStatus, reason } = {}, context = {}) {
    assertBillingCapability(this.runtime, 'lifecycleEnabled');
    const tenantId = requireTenant(context);
    const actorId = requireActor(context);
    const session = requireTransactionSession(context);
    const nextStatus = requireText(toStatus, 'toStatus', 32).toUpperCase();
    const normalizedReason = requireText(reason, 'reason', 1000);
    const current = await this.repository.findSubscription(tenantId, subscriptionId, { session });
    if (!current) throw new BillingDomainError('BILLING_SUBSCRIPTION_NOT_FOUND', 'Subscription was not found in the authenticated tenant.', { statusCode: 404 });
    const allowed = SUBSCRIPTION_TRANSITIONS[current.status] || [];
    if (!allowed.includes(nextStatus)) {
      throw new BillingDomainError('BILLING_SUBSCRIPTION_TRANSITION_INVALID', `Transition ${current.status} → ${nextStatus} is not permitted.`, { statusCode: 409, details: { currentStatus: current.status, nextStatus } });
    }
    const occurredAt = this.clock();
    const update = {
      $set: {
        status: nextStatus,
        ...(nextStatus === 'CANCELLED' ? { cancelledAt: occurredAt, cancellationReason: normalizedReason, cancelAtPeriodEnd: false } : {}),
      },
      $push: { stateHistory: { from: current.status, to: nextStatus, actorId, reason: normalizedReason, occurredAt, correlationId: context.correlationId || null } },
    };
    const updated = await this.repository.transitionSubscription(tenantId, subscriptionId, current.status, update, { session });
    if (!updated) throw new BillingDomainError('BILLING_SUBSCRIPTION_CONCURRENT_CHANGE', 'Subscription changed concurrently; reload before retrying.', { statusCode: 409 });
    await recordBillingAudit(this.audit, { action: 'BILLING_SUBSCRIPTION_STATE_CHANGED', actorId, tenantId, resourceType: 'Subscription', resourceId: String(subscriptionId), previousState: current.status, newState: nextStatus, reason: normalizedReason, correlationId: context.correlationId || null, occurredAt }, { session });
    return updated;
  }

  async cancel({ subscriptionId, reason, atPeriodEnd = false } = {}, context = {}) {
    if (atPeriodEnd) {
      assertBillingCapability(this.runtime, 'lifecycleEnabled');
      const tenantId = requireTenant(context);
      const actorId = requireActor(context);
      const session = requireTransactionSession(context);
      const current = await this.repository.findSubscription(tenantId, subscriptionId, { session });
      if (!current || current.status !== 'ACTIVE') throw new BillingDomainError('BILLING_SUBSCRIPTION_STATE_INVALID', 'Only an active subscription can be scheduled for end-of-period cancellation.');
      const normalizedReason = requireText(reason, 'reason', 1000);
      const updated = await this.repository.transitionSubscription(tenantId, subscriptionId, 'ACTIVE', { $set: { cancelAtPeriodEnd: true, cancellationReason: normalizedReason } }, { session });
      if (!updated) throw new BillingDomainError('BILLING_SUBSCRIPTION_CONCURRENT_CHANGE', 'Subscription changed concurrently.', { statusCode: 409 });
      await recordBillingAudit(this.audit, { action: 'BILLING_SUBSCRIPTION_CANCELLATION_SCHEDULED', actorId, tenantId, resourceType: 'Subscription', resourceId: String(subscriptionId), previousState: 'ACTIVE', newState: 'ACTIVE/CANCEL_AT_PERIOD_END', reason: normalizedReason, occurredAt: this.clock() }, { session });
      return updated;
    }
    return this.transition({ subscriptionId, toStatus: 'CANCELLED', reason }, context);
  }
}

export default SubscriptionService;
