import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Vercel routes JSON group API requests to backend while preserving browser deep links', async () => {
  const config = JSON.parse(await read('../../frontend/vercel.json'));
  const api = config.routes.find((rule) => rule.src === '/api(?:/(.*))?$');
  const groups = config.routes.find((rule) => rule.src === '/groups(?:/(.*))?$');
  assert.deepEqual(api, { src: '/api(?:/(.*))?$', dest: '/api/[...path]?path=$1' });
  assert.deepEqual(groups, { src: '/groups(?:/(.*))?$', headers: { accept: 'application/json.*' }, dest: '/api/[...path]?path=groups/$1' });
  assert.deepEqual(config.routes.at(-2), { handle: 'filesystem' });
  assert.deepEqual(config.routes.at(-1), { src: '/(.*)', dest: '/index.html' });
});

test('same-origin API bridge is server-configured and fails closed without public upstream configuration', async () => {
  const proxy = await read('../../frontend/api/[...path].js');
  const productionEnv = await read('../../frontend/.env.production.example');
  assert.match(proxy, /process\.env\.TITECH_API_ORIGIN/);
  assert.doesNotMatch(proxy, /request\.headers\.get\(['"]x-forwarded-host/);
  assert.match(proxy, /API_PROXY_NOT_CONFIGURED/);
  assert.match(proxy, /MAX_REQUEST_BYTES/);
  assert.match(proxy, /AbortSignal\.timeout/);
  assert.match(productionEnv, /TITECH_API_ORIGIN/);
  assert.match(productionEnv, /server-side/);
  assert.doesNotMatch(productionEnv, /^VITE_TITECH_API_ORIGIN=/m);
});
