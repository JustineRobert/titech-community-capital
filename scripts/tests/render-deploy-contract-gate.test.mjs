import assert from 'node:assert/strict';
import test from 'node:test';
import { loadRenderContractSnapshot, validateRenderDeployContract } from '../render-deploy-contract-gate.mjs';

const snapshot = () => structuredClone(loadRenderContractSnapshot());
const failedIds = (result) => result.failures.map((item) => item.id);

test('current repository satisfies the Render deployment contract', () => {
  const result = validateRenderDeployContract(snapshot());
  assert.equal(result.status, 'PASS', JSON.stringify(result.failures, null, 2));
});

test('deployment contract rejects a missing or development-only root start command', () => {
  const invalid = snapshot();
  invalid.rootPackage.scripts.start = 'npm run dev';
  assert.ok(failedIds(validateRenderDeployContract(invalid)).includes('production-root-start'));
});

test('deployment contract rejects a no-op backend build', () => {
  const invalid = snapshot();
  invalid.backendPackage.scripts.build = "node -e \"console.log('build passed')\"";
  assert.ok(failedIds(validateRenderDeployContract(invalid)).includes('backend-build-is-not-a-noop'));
});

test('deployment contract rejects Render builds that omit the explicit hosted installer opt-in', () => {
  const invalid = snapshot();
  invalid.renderInstructions = invalid.renderInstructions.replace('TITECH_HOSTED_BUILD=1 npm run install:all && npm run build', 'npm run install:all && npm run build');
  assert.ok(failedIds(validateRenderDeployContract(invalid)).includes('render-build-command-documented'));
});

test('deployment contract rejects broken runtime pins and lockfile drift', () => {
  const invalid = snapshot();
  invalid.nodePin = '22.16.0';
  invalid.frontendLock.lockfileVersion = 2;
  const failures = failedIds(validateRenderDeployContract(invalid));
  assert.ok(failures.includes('runtime-pins'));
  assert.ok(failures.includes('frontend-lock-contract'));
});

test('deployment contract rejects loss of dynamic port and readiness routing', () => {
  const invalid = snapshot();
  invalid.serverSource = invalid.serverSource.replaceAll('process.env.PORT', '5000');
  invalid.routeSource = invalid.routeSource.replace('${API_PREFIX}/ready', '/ready-removed');
  const failures = failedIds(validateRenderDeployContract(invalid));
  assert.ok(failures.includes('dynamic-host-and-port'));
  assert.ok(failures.includes('health-and-readiness-registered'));
});
