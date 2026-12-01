import crypto from 'node:crypto';
import mongoose from 'mongoose';
import Loan from '../../../models/Loan.js';
import LoanApplicationRepository from '../repositories/loanApplicationRepository.js';

const APPLICATION_FIELDS = new Set([
  'groupId',
  'amount',
  'purpose',
  'repaymentPeriodMonths',
  'description',
]);

function applicationError(message, code, statusCode = 422) {
  const error = new Error(message);
  error.code = code;
  error.statusCode = statusCode;
  return error;
}

function requireObjectId(value, field) {
  const normalized = value == null ? '' : String(value).trim();
  if (!/^[a-f\d]{24}$/i.test(normalized)) {
    throw applicationError(`${field} must be a valid identifier.`, 'LOAN_APPLICATION_INPUT_INVALID');
  }
  return normalized;
}

function normalizeAmount(value) {
  if (typeof value !== 'number' && typeof value !== 'string') {
    throw applicationError('amount must be a positive whole-number UGX amount.', 'LOAN_APPLICATION_AMOUNT_INVALID');
  }
  const normalized = String(value).trim();
  const amount = Number(normalized);
  if (!/^(?:0|[1-9]\d*)$/.test(normalized) || !Number.isSafeInteger(amount) || amount <= 0) {
    throw applicationError('amount must be a positive whole-number UGX amount.', 'LOAN_APPLICATION_AMOUNT_INVALID');
  }
  return amount;
}

function normalizeRepaymentPeriod(value) {
  if (value == null) return 6;
  if (typeof value !== 'number' && typeof value !== 'string') {
    throw applicationError(
      'repaymentPeriodMonths must be a whole number between 1 and 120.',
      'LOAN_APPLICATION_REPAYMENT_PERIOD_INVALID',
    );
  }
  const normalized = String(value).trim();
  const months = Number(normalized);
  if (!/^[1-9]\d*$/.test(normalized) || !Number.isSafeInteger(months) || months > 120) {
    throw applicationError(
      'repaymentPeriodMonths must be a whole number between 1 and 120.',
      'LOAN_APPLICATION_REPAYMENT_PERIOD_INVALID',
    );
  }
  return months;
}

function normalizeApplication(body = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw applicationError('Loan application body must be an object.', 'LOAN_APPLICATION_INPUT_INVALID');
  }

  const unsupportedField = Object.keys(body).find((field) => !APPLICATION_FIELDS.has(field));
  if (unsupportedField) {
    throw applicationError(
      `${unsupportedField} cannot be supplied when applying for a loan.`,
      'LOAN_APPLICATION_FIELD_NOT_ALLOWED',
    );
  }

  const purpose = body.purpose == null ? 'PERSONAL' : String(body.purpose).trim().toUpperCase();
  const allowedPurposes = Loan.schema.path('purpose')?.enumValues || [];
  if (!allowedPurposes.includes(purpose)) {
    throw applicationError('purpose is not supported.', 'LOAN_APPLICATION_PURPOSE_INVALID');
  }

  let description;
  if (body.description != null) {
    if (typeof body.description !== 'string' || body.description.length > 2000) {
      throw applicationError('description must be a string of at most 2000 characters.', 'LOAN_APPLICATION_DESCRIPTION_INVALID');
    }
    description = body.description.trim();
  }

  return {
    groupId: requireObjectId(body.groupId, 'groupId'),
    amount: normalizeAmount(body.amount),
    purpose,
    repaymentPeriodMonths: normalizeRepaymentPeriod(body.repaymentPeriodMonths),
    ...(description ? { description } : {}),
  };
}

function resolveAuditActorRole(user) {
  const roles = [
    ...(Array.isArray(user?.roles) ? user.roles : []),
    user?.role,
  ]
    .filter((role) => typeof role === 'string')
    .map((role) => role.trim().toLowerCase());

  if (roles.includes('group_admin')) return 'group_admin';
  if (roles.some((role) => ['admin', 'tenant_admin', 'super_admin', 'platform_admin'].includes(role))) {
    return 'admin';
  }
  return 'user';
}

export async function createLoanApplication({
  tenantId,
  user,
  body,
  idempotencyKey,
  correlationId = null,
  requestId = null,
  completeIdempotency,
  failIdempotency,
}) {
  const normalizedTenantId = requireObjectId(tenantId, 'tenantId');
  const userId = requireObjectId(user?.id || user?._id, 'userId');
  const key = String(idempotencyKey || '').trim();
  if (!key || key.length > 256) {
    throw applicationError('A valid idempotency key is required.', 'LOAN_APPLICATION_IDEMPOTENCY_REQUIRED', 503);
  }
  if (typeof completeIdempotency !== 'function' || typeof failIdempotency !== 'function') {
    throw applicationError(
      'Loan application idempotency handlers are required.',
      'LOAN_APPLICATION_IDEMPOTENCY_REQUIRED',
      503,
    );
  }

  const session = await mongoose.startSession();
  let applicationResult;

  try {
    const application = normalizeApplication(body);
    await session.withTransaction(async () => {
      const group = await LoanApplicationRepository.findTenantGroup(
        normalizedTenantId,
        application.groupId,
        session,
      );
      if (!group || group.status !== 'active') {
        throw applicationError('The requested group was not found.', 'LOAN_APPLICATION_GROUP_NOT_FOUND', 404);
      }
      if (!group.hasMember(userId)) {
        throw applicationError(
          'An active group membership is required to apply for a loan.',
          'LOAN_APPLICATION_MEMBERSHIP_REQUIRED',
          403,
        );
      }

      const loan = await LoanApplicationRepository.createLoan({
        tenantId: normalizedTenantId,
        user: userId,
        group: application.groupId,
        amount: application.amount,
        purpose: application.purpose,
        repaymentPeriodMonths: application.repaymentPeriodMonths,
        description: application.description,
        status: 'pending',
        creditDecision: 'PENDING',
      }, session);

      await LoanApplicationRepository.createAudit({
        tenantId: normalizedTenantId,
        eventId: `loan-application-${crypto.randomUUID()}`,
        idempotencyKey: key,
        correlationId,
        requestId,
        action: 'loan_applied',
        loan: loan._id,
        user: userId,
        group: application.groupId,
        actor: userId,
        actorRole: resolveAuditActorRole(user),
        amount: String(application.amount),
        currency: 'UGX',
        description: 'Member submitted a loan application for review.',
        status: 'success',
        session,
      }, session);

      applicationResult = {
        loanId: String(loan._id),
        groupId: String(loan.group),
        amount: loan.amount,
        currency: 'UGX',
        purpose: loan.purpose,
        repaymentPeriodMonths: loan.repaymentPeriodMonths,
        status: loan.status,
        creditDecision: loan.creditDecision,
      };
      await completeIdempotency({
        ...applicationResult,
      }, session);
    });
  } catch (error) {
    const statusCode = Number(error?.statusCode || error?.status || 500);
    const responseBody = {
      success: false,
      code: error?.code || 'LOAN_APPLICATION_FAILED',
      message: statusCode >= 500
        ? 'Loan application could not be completed.'
        : error.message,
    };
    const failureSession = await mongoose.startSession();
    try {
      await failureSession.withTransaction(async () => {
        await failIdempotency({
          statusCode: statusCode >= 400 && statusCode < 600 ? statusCode : 500,
          body: responseBody,
          errorCode: responseBody.code,
          session: failureSession,
        });
      });
    } finally {
      await failureSession.endSession();
    }
    throw error;
  } finally {
    await session.endSession();
  }

  return applicationResult;
}
