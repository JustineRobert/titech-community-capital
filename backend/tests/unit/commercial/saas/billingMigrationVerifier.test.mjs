import test from 'node:test';
import assert from 'node:assert/strict';
import { CANONICAL_COLLECTIONS, MIGRATION_ID, evaluateMigrationEvidence } from '../../../../scripts/commercial/verifySaasBillingMigration.js';

const completeIndexes = {
  [CANONICAL_COLLECTIONS.plans]: ['uniq_titech_billing_plan_code_version', 'idx_titech_billing_plan_tier_active_public_effective'],
  [CANONICAL_COLLECTIONS.subscriptions]: ['uniq_titech_subscription_tenant_idempotency', 'idx_titech_subscription_tenant_status_period_end'],
  [CANONICAL_COLLECTIONS.invoices]: ['uniq_titech_billing_invoice_generation_key', 'uniq_titech_billing_invoice_tenant_idempotency', 'idx_titech_billing_invoice_tenant_status_due'],
  [CANONICAL_COLLECTIONS.usage]: ['idx_titech_usage_tenant_meter_period', 'idx_titech_usage_source_reference'],
};
const allCollections = Object.values(CANONICAL_COLLECTIONS);

 test('migration verifier requires canonical collections, a completed state, balanced reconciliation and expected indexes', () => {
  const report = evaluateMigrationEvidence({
    collectionNames: allCollections,
    state: { _id: MIGRATION_ID, status: 'COMPLETED', summary: { recordErrors: 0, reconciliation: { balanced: true } } },
    indexNames: completeIndexes,
  });
  assert.equal(report.status, 'VERIFIED');
  assert.equal(report.failed, 0);
  assert.ok(report.passed > 10);
});

test('migration verifier fails when indexes or reconciliation evidence are missing', () => {
  const report = evaluateMigrationEvidence({
    collectionNames: allCollections,
    state: { _id: MIGRATION_ID, status: 'COMPLETED', summary: { recordErrors: 2, reconciliation: { balanced: false } } },
    indexNames: { ...completeIndexes, [CANONICAL_COLLECTIONS.invoices]: [] },
  });
  assert.equal(report.status, 'NOT_VERIFIED');
  assert.ok(report.failed >= 5);
});

test('empty-source migration is distinguished from migrated customer billing data', () => {
  const report = evaluateMigrationEvidence({
    collectionNames: allCollections,
    state: { _id: MIGRATION_ID, status: 'COMPLETED_NO_SOURCE_DATA', summary: { recordErrors: 0, reconciliation: { balanced: true } } },
    indexNames: completeIndexes,
  });
  assert.equal(report.status, 'VERIFIED_NO_SOURCE_DATA');
  assert.equal(report.sourceDataFound, false);
});
