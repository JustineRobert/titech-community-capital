/**
 * Canonical presentation contract for the employer-to-employee payroll flow.
 *
 * This describes the intended operating sequence only. It is not a provider
 * availability registry, a live batch state, or evidence of payment settlement.
 */
export const PAYROLL_WORKFLOW_STAGES = Object.freeze([
  Object.freeze({
    id: 'employer-onboarding',
    titleKey: 'workflow.employer.title',
    detailKey: 'workflow.employer.detail',
  }),
  Object.freeze({
    id: 'employee-onboarding',
    titleKey: 'workflow.employee.title',
    detailKey: 'workflow.employee.detail',
  }),
  Object.freeze({
    id: 'payroll-and-fees',
    titleKey: 'workflow.engine.title',
    detailKey: 'workflow.engine.detail',
  }),
  Object.freeze({
    id: 'payment-orchestration',
    titleKey: 'workflow.orchestration.title',
    detailKey: 'workflow.orchestration.detail',
  }),
  Object.freeze({
    id: 'payment-channels',
    titleKey: 'workflow.providers.title',
    detailKey: 'workflow.providers.detail',
  }),
  Object.freeze({
    id: 'settlement-reconciliation',
    titleKey: 'workflow.reconciliation.title',
    detailKey: 'workflow.reconciliation.detail',
  }),
  Object.freeze({
    id: 'paid-and-reconciled',
    titleKey: 'workflow.complete.title',
    detailKey: 'workflow.complete.detail',
    terminal: true,
  }),
]);

export const PAYROLL_WORKFLOW_PROVIDERS = Object.freeze([
  Object.freeze({
    id: 'mobile-money',
    titleKey: 'workflow.provider.mobileMoney.title',
    detailKey: 'workflow.provider.mobileMoney.detail',
  }),
  Object.freeze({
    id: 'banks',
    titleKey: 'workflow.provider.banks.title',
    detailKey: 'workflow.provider.banks.detail',
  }),
  Object.freeze({
    id: 'aggregators',
    titleKey: 'workflow.provider.aggregators.title',
    detailKey: 'workflow.provider.aggregators.detail',
  }),
]);
