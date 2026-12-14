import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');
const route = read('backend/routes/savings-read.routes.js');
const registry = read('backend/routes/index.js');
const frontend = read('frontend/src/pages/Transactions.jsx');
const csv = read('backend/utils/csvExport.js');

test('transaction export is mounted behind the canonical authentication and tenant boundary', () => {
  assert.match(registry, /app\.use\('\/api\/transactions', authenticate, tenantAuthorization, savingsReadRoutes\)/);
  assert.match(route, /router\.get\('\/export', requirePermission\(SAVINGS_PERMISSION\)/);
  assert.match(route, /const tenantId = getTenantObjectId\(req\)/);
  assert.match(route, /tenantId,\s*savingsId:/);
});

test('transaction export applies bounded, validated filters and refuses silent truncation', () => {
  assert.match(route, /const EXPORT_MAX_ROWS = 5000/);
  assert.match(route, /TRANSACTION_EXPORT_LIMIT_EXCEEDED/);
  assert.match(route, /Transaction\.countDocuments\(filter\)/);
  assert.match(route, /limit\(EXPORT_MAX_ROWS \+ 1\)/);
  assert.match(route, /SAVINGS_TRANSACTION_TYPE_INVALID/);
  assert.match(route, /SAVINGS_TRANSACTION_STATUS_INVALID/);
  assert.ok(route.includes("cancelled: ['CANCELLED']"));
  assert.ok(route.includes("expired: ['EXPIRED']"));
});

test('transaction export emits a fixed read-only CSV contract with secure response headers', () => {
  assert.match(route, /serializeCsv\(rows, EXPORT_COLUMNS\)/);
  assert.match(route, /Content-Disposition/);
  assert.match(route, /text\/csv; charset=utf-8/);
  assert.match(route, /Cache-Control', 'no-store, max-age=0'/);
  assert.match(route, /X-Content-Type-Options', 'nosniff'/);
  assert.doesNotMatch(route, /ledgerService|createJournal|postLedger|initiatePayment|updateBalance/);
});

test('export text cells neutralize spreadsheet formula injection and quote CSV data', () => {
  assert.match(csv, /formulaSafe && \/\^\[/);
  assert.match(csv, /replaceAll\('"', '""'\)/);
  assert.ok(csv.includes('\\uFEFF'));
});

test('transaction dashboard sends its active search, type and status filters to export', () => {
  assert.match(frontend, /api\.get\([\s\S]{0,160}'\/api\/transactions\/export'[\s\S]{0,260}params:/);
  assert.match(frontend, /search: search\.trim\(\) \|\| undefined/);
  assert.match(frontend, /type: typeFilter === 'all' \? undefined : typeFilter/);
  assert.match(frontend, /status: statusFilter === 'all' \? undefined : statusFilter/);
  assert.ok(frontend.includes("['success', 'settled'].includes(rawStatus)"));
  assert.ok(frontend.includes("'cancelled'") && frontend.includes("'expired'"));
  assert.match(frontend, /\['success', 'settled'\]\.includes\(rawStatus\)/);
  assert.match(frontend, /'cancelled',[\s\S]*'expired'/);
});
