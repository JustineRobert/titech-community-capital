import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const dashboard = await readFile(new URL('../../frontend/src/pages/agriculture/AgricultureDashboard.jsx', import.meta.url), 'utf8');
const controller = await readFile(new URL('../../backend/modules/agriculture/controllers/agriculture.controller.js', import.meta.url), 'utf8');
const service = await readFile(new URL('../../backend/modules/agriculture/services/agriculture.service.js', import.meta.url), 'utf8');

 test('Agriculture KPI totals are separate from bounded list projections', () => {
  assert.match(controller, /service\.list\(\{ tenantId, resource, limit \}\)/);
  assert.match(controller, /service\.countResource\(\{ tenantId, resource \}\)/);
  assert.match(controller, /\{ data, total, limit:/);
  assert.match(service, /Model\.countDocuments\(\{ \.\.\.filter, tenantId: tenantObjectId\(tenantId\) \}\)\.exec\(\)/);
});

test('Agriculture dashboard never converts missing totals into zero', () => {
  assert.match(dashboard, /Number\.isSafeInteger\(total\) && total >= 0/);
  assert.match(dashboard, /next\[resource\] = null/);
  assert.match(dashboard, /'Unavailable'/);
  assert.doesNotMatch(dashboard, /\?\?\s*0/);
});

test('Agriculture connectivity status is based on actual API resource responses', () => {
  assert.match(dashboard, /successfulResources === RESOURCES\.length/);
  assert.match(dashboard, /successfulResources > 0/);
  assert.match(dashboard, /Agriculture API responding/);
  assert.doesNotMatch(dashboard, /navigator\.onLine/);
  assert.doesNotMatch(dashboard, />Online</);
});

test('Agriculture dashboard avoids unsupported end-to-end verification claims', () => {
  assert.match(dashboard, /Operational workflow map/);
  assert.match(dashboard, /not a certification of end-to-end readiness/);
  assert.doesNotMatch(dashboard, /Verified architecture/);
});
