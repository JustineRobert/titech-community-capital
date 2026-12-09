import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveInstallGuardMode } from '../safe-install-policy.mjs';

test('local installs retain the process guard by default', () => {
  assert.equal(resolveInstallGuardMode({}), 'LOCAL_PORT_GUARD');
  assert.equal(resolveInstallGuardMode({ RENDER: 'true' }), 'LOCAL_PORT_GUARD');
  assert.equal(resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1' }), 'LOCAL_PORT_GUARD');
});

test('hosted-build bypass requires the explicit flag and a hosted runner marker', () => {
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1', RENDER: 'true' }),
    'HOSTED_BUILD_ISOLATED',
  );
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1', RENDER_SERVICE_ID: 'srv-example' }),
    'HOSTED_BUILD_ISOLATED',
  );
});

test('generic and self-hosted CI markers never disable local process inspection', () => {
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1', CI: 'true' }),
    'LOCAL_PORT_GUARD',
  );
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1', GITHUB_ACTIONS: 'true' }),
    'LOCAL_PORT_GUARD',
  );
});

test('non-explicit and malformed opt-in values never disable local process inspection', () => {
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: 'true', RENDER: 'true' }),
    'LOCAL_PORT_GUARD',
  );
  assert.equal(
    resolveInstallGuardMode({ TITECH_HOSTED_BUILD: '1', CI: 'false' }),
    'LOCAL_PORT_GUARD',
  );
});
