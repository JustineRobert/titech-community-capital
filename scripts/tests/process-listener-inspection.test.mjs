import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assertFallbackCoversPorts,
  listSsListenerPorts,
  parseLsofListeners,
  parseSsListeners,
} from '../process-listener-inspection.mjs';

test('ss parser extracts protected IPv4 and IPv6 listeners with process identity', () => {
  const output = [
    'State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process',
    'LISTEN 0      128    127.0.0.1:5000      0.0.0.0:*       users:(("node",pid=412,fd=20))',
    'LISTEN 0      128    [::]:3000           [::]:*          users:(("node",pid=413,fd=21))',
    'LISTEN 0      128    127.0.0.1:9090      0.0.0.0:*       users:(("redis-server",pid=414,fd=22))',
  ].join('\n');

  assert.deepEqual(parseSsListeners(output, [3000, 5000]), [
    { Port: 5000, PID: 412, Name: 'node' },
    { Port: 3000, PID: 413, Name: 'node' },
  ]);
});

test('ss parser fails closed when a protected listener has no visible PID', () => {
  const output = 'LISTEN 0 128 *:5000 *:*';
  assert.throws(() => parseSsListeners(output, [5000]), /cannot identify the owning PID/i);
});

test('lsof parser extracts multiple protected listeners and IPv6 endpoints', () => {
  const output = [
    'p512',
    'cnode',
    'n*:3000',
    'n[::1]:5000',
    'p513',
    'credis-server',
    'n127.0.0.1:6379',
  ].join('\n');

  assert.deepEqual(parseLsofListeners(output, [3000, 5000]), [
    { Port: 3000, PID: 512, Name: 'node' },
    { Port: 5000, PID: 512, Name: 'node' },
  ]);
});

test('lsof parser fails closed when a protected listener has no owning PID', () => {
  assert.throws(() => parseLsofListeners('n*:5000', [5000]), /cannot identify the owning PID/i);
});

test('listener parsers ignore ports outside the protected set', () => {
  assert.deepEqual(parseSsListeners('LISTEN 0 128 *:6379 *:* users:(("redis",pid=9,fd=1))', [3000, 5000]), []);
  assert.deepEqual(parseLsofListeners('p9\ncred\nn*:6379', [3000, 5000]), []);
});


test('ss-discovered protected ports must remain visible in the lsof fallback', () => {
  const ssPorts = listSsListenerPorts('LISTEN 0 128 *:5000 *:*', [3000, 5000]);
  assert.deepEqual(ssPorts, [5000]);
  assert.throws(() => assertFallbackCoversPorts(ssPorts, []), /did not identify every protected listener/i);
  assert.doesNotThrow(() => assertFallbackCoversPorts(ssPorts, [{ Port: 5000, PID: 99, Name: 'node' }]));
});
