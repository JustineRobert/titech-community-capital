import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { requireCapabilityFlag } from '../../middleware/capabilityFeatureFlag.js';

const root = new URL('../../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

test('public faith-giving GET routes do not depend on the institution write-capability feature flag', async () => {
  const routes = await read('modules/faith-community-giving/faithGiving.public.routes.js');
  assert.match(routes, /router\.get\('\/', listPublicCampaigns\)/);
  assert.match(routes, /router\.get\('\/:publicReference', readPublicCampaign\)/);
  assert.doesNotMatch(routes, /requireCapabilityFlag|TITECH_FAITH_GIVING_ENABLED/);
});

test('protected Faith Giving operations remain capability-gated after action authorization', async () => {
  const routes = await read('modules/faith-community-giving/faithGiving.routes.js');
  assert.match(routes, /requireCapabilityFlag\('TITECH_FAITH_GIVING_ENABLED'\)/);
  const declarations = routes.split(/\r?\n/).filter((line) => /^router\.(?:get|post|patch)\(/.test(line));
  assert.equal(declarations.length, 15, 'the protected campaign, pledge and expense route inventory must remain complete');
  const gated = declarations.filter((line) => line.includes('enabled'));
  assert.equal(gated.length, declarations.length, 'every administrative or pledge route must remain capability-gated');
  for (const line of gated) {
    assert.ok(line.indexOf('requirePermission(') >= 0, `route lacks action authorization: ${line}`);
    assert.ok(line.indexOf('requirePermission(') < line.indexOf('enabled'), `capability state must not mask an authorization denial: ${line}`);
  }
});

test('public faith-giving data dependency errors are returned as safe service-unavailable responses', async () => {
  const controller = await read('modules/faith-community-giving/faithGiving.controller.js');
  assert.match(controller, /FAITH_GIVING_DEPENDENCY_UNAVAILABLE/);
  assert.match(controller, /server selection timed out/);
});


test('disabled Faith Giving capability returns the documented non-retryable 503 for protected operations', () => {
  const key = 'TITECH_FAITH_GIVING_ENABLED';
  const previous = process.env[key];
  delete process.env[key];
  let statusCode = 0;
  let payload = null;
  const res = {
    status(code) { statusCode = code; return this; },
    json(body) { payload = body; return this; },
  };
  try {
    requireCapabilityFlag(key)({ requestId: '12345678-1234-1234-1234-123456789012', correlationId: '12345678-1234-1234-1234-123456789012' }, res, () => {
      assert.fail('Disabled capability middleware must not continue.');
    });
    assert.equal(statusCode, 503);
    assert.equal(payload?.error?.code, 'CAPABILITY_DISABLED');
    assert.equal(payload?.error?.capability, key);
    assert.equal(payload?.error?.retryable, false);
    assert.equal(Buffer.byteLength(JSON.stringify(payload)), 334, 'UUID-sized request/correlation identifiers reproduce the observed response length');
  } finally {
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  }
});
