#!/usr/bin/env node
/**
 * Read-only verifier for the canonical SaaS billing consolidation migration.
 *
 * This command never creates collections/indexes, edits migration state, imports
 * legacy data, or changes financial records. It only inspects the configured
 * MongoDB database and exits non-zero when evidence is missing or inconsistent.
 */

import process from 'node:process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MIGRATION_ID = '20260830_120000_consolidate_titech_saas_billing';
export const CANONICAL_COLLECTIONS = Object.freeze({
  plans: 'titech_billing_plans',
  subscriptions: 'titech_subscriptions',
  invoices: 'titech_billing_invoices',
  usage: 'titech_usage_records',
  migrationState: 'titech_billing_migration_state',
});

const REQUIRED_INDEXES = Object.freeze({
  [CANONICAL_COLLECTIONS.plans]: [
    'uniq_titech_billing_plan_code_version',
    'idx_titech_billing_plan_tier_active_public_effective',
  ],
  [CANONICAL_COLLECTIONS.subscriptions]: [
    'uniq_titech_subscription_tenant_idempotency',
    'idx_titech_subscription_tenant_status_period_end',
  ],
  [CANONICAL_COLLECTIONS.invoices]: [
    'uniq_titech_billing_invoice_generation_key',
    'uniq_titech_billing_invoice_tenant_idempotency',
    'idx_titech_billing_invoice_tenant_status_due',
  ],
  [CANONICAL_COLLECTIONS.usage]: [
    'idx_titech_usage_tenant_meter_period',
    'idx_titech_usage_source_reference',
  ],
});

export function evaluateMigrationEvidence({ collectionNames = [], state = null, indexNames = {} } = {}) {
  const available = new Set(collectionNames);
  const checks = [];
  for (const [category, collection] of Object.entries(CANONICAL_COLLECTIONS)) {
    checks.push({
      id: `collection:${category}`,
      passed: available.has(collection),
      detail: available.has(collection) ? `${collection} exists` : `${collection} is missing`,
    });
  }

  const stateExists = Boolean(state && String(state._id) === MIGRATION_ID);
  checks.push({
    id: 'migration-state',
    passed: stateExists,
    detail: stateExists ? `migration state status=${String(state.status || 'UNKNOWN')}` : 'migration state document is missing',
  });

  const successfulStatus = state?.status === 'COMPLETED' || state?.status === 'COMPLETED_NO_SOURCE_DATA';
  checks.push({
    id: 'migration-status',
    passed: successfulStatus,
    detail: successfulStatus ? `migration status=${state.status}` : `migration status is not complete (${String(state?.status || 'NOT_FOUND')})`,
  });

  const reconciliation = state?.summary?.reconciliation;
  const balanced = reconciliation?.balanced === true;
  checks.push({
    id: 'migration-reconciliation',
    passed: balanced,
    detail: balanced ? 'stored migration reconciliation is balanced' : 'balanced migration reconciliation evidence is missing',
  });

  const recordErrors = Number(state?.summary?.recordErrors ?? 0);
  const noRecordErrors = Number.isSafeInteger(recordErrors) && recordErrors === 0;
  checks.push({
    id: 'migration-record-errors',
    passed: noRecordErrors,
    detail: noRecordErrors ? 'no stored migration record errors' : `stored migration record errors=${String(state?.summary?.recordErrors)}`,
  });

  for (const [collection, required] of Object.entries(REQUIRED_INDEXES)) {
    const existing = new Set(indexNames[collection] || []);
    for (const index of required) {
      checks.push({
        id: `index:${collection}:${index}`,
        passed: existing.has(index),
        detail: existing.has(index) ? `index ${index} exists` : `required index ${index} is missing`,
      });
    }
  }

  const noSourceData = state?.status === 'COMPLETED_NO_SOURCE_DATA';
  const failed = checks.some((check) => !check.passed);
  return Object.freeze({
    status: failed ? 'NOT_VERIFIED' : (noSourceData ? 'VERIFIED_NO_SOURCE_DATA' : 'VERIFIED'),
    migration: MIGRATION_ID,
    checkedAt: new Date().toISOString(),
    checks,
    passed: checks.filter((check) => check.passed).length,
    failed: checks.filter((check) => !check.passed).length,
    sourceDataFound: !noSourceData,
  });
}

function usage() {
  process.stdout.write([
    'TITech SaaS Billing migration verifier (read-only)',
    '',
    'Usage: npm run verify:saas-billing',
    '',
    'Requires MONGO_URI or MONGODB_URI for the intended database.',
    'The verifier does not modify collections, indexes or migration state.',
    '',
  ].join('\n'));
}

async function main() {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    usage();
    return 0;
  }

  const nodeVersion = process.versions.node.split('.').map(Number);
  const supported = nodeVersion[0] > 24 || (nodeVersion[0] === 24 && nodeVersion[1] >= 15);
  if (!supported) {
    process.stderr.write(`BLOCKED: Node.js >=24.15.0 is required; observed ${process.versions.node}.\n`);
    return 2;
  }

  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    process.stderr.write('BLOCKED: set MONGO_URI or MONGODB_URI for the intended database. No local/default database is assumed.\n');
    return 2;
  }

  const mongooseModule = await import('mongoose');
  const mongoose = mongooseModule.default || mongooseModule;
  try {
    await mongoose.connect(uri, {
      appName: 'TITech-SaaS-Billing-Migration-ReadOnly-Verifier',
      serverSelectionTimeoutMS: 10_000,
      maxPoolSize: 2,
      minPoolSize: 0,
      readPreference: 'primaryPreferred',
    });

    const db = mongoose.connection.db;
    if (!db) throw new Error('MongoDB connection does not expose a database handle.');
    const collections = await db.listCollections({}, { nameOnly: true }).toArray();
    const collectionNames = collections.map((entry) => entry.name).filter(Boolean);
    const state = await db.collection(CANONICAL_COLLECTIONS.migrationState).findOne({ _id: MIGRATION_ID });
    const indexNames = {};
    for (const collection of Object.keys(REQUIRED_INDEXES)) {
      if (!collectionNames.includes(collection)) continue;
      const indexes = await db.collection(collection).listIndexes().toArray();
      indexNames[collection] = indexes.map((index) => index.name).filter(Boolean);
    }

    const report = evaluateMigrationEvidence({ collectionNames, state, indexNames });
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    if (report.status === 'VERIFIED_NO_SOURCE_DATA') {
      process.stderr.write('WARNING: migration mechanics are verified, but the migration found no source billing records. This is not customer billing activation evidence.\n');
    }
    return report.status === 'NOT_VERIFIED' ? 1 : 0;
  } finally {
    await mongoose.disconnect();
  }
}

const isMain = Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().then((code) => { process.exitCode = code; }).catch((error) => {
    process.stderr.write(`SaaS billing migration verification failed: ${error?.name || 'Error'}: ${error?.message || 'unknown error'}\n`);
    process.exitCode = 1;
  });
}
