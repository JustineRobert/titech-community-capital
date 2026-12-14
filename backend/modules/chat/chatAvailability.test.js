import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveChatAvailability } from './chatAvailability.js';

test('Chat availability remains disabled when the server release flag is off', () => {
  const result = resolveChatAvailability({ enabled: false, persistenceReady: true, socketReady: true, redisReady: true, distributedDeliveryReady: true });
  assert.equal(result.status, 'DISABLED');
  assert.equal(result.operational, false);
  assert.equal(result.canUse, false);
});

test('Chat availability fails closed when Mongo persistence or the canonical socket is unavailable', () => {
  const noDatabase = resolveChatAvailability({ enabled: true, persistenceReady: false, socketReady: true, redisReady: true, distributedDeliveryReady: true });
  const noSocket = resolveChatAvailability({ enabled: true, persistenceReady: true, socketReady: false, redisReady: true, distributedDeliveryReady: true });
  assert.equal(noDatabase.status, 'DEPENDENCY_UNAVAILABLE');
  assert.equal(noSocket.status, 'DEPENDENCY_UNAVAILABLE');
  assert.equal(noDatabase.canUse, false);
  assert.equal(noSocket.canUse, false);
});

test('Chat may report limited single-instance capability without claiming distributed delivery', () => {
  const result = resolveChatAvailability({ enabled: true, persistenceReady: true, socketReady: true, redisReady: false, distributedDeliveryReady: false });
  assert.equal(result.status, 'DEGRADED');
  assert.equal(result.operational, false);
  assert.equal(result.canUse, true);
  assert.equal(result.capabilities.distributedDelivery, false);
});

test('Chat reports full availability only when Redis distribution is actually attached and ready', () => {
  const result = resolveChatAvailability({ enabled: true, persistenceReady: true, socketReady: true, redisReady: true, distributedDeliveryReady: true });
  assert.equal(result.status, 'AVAILABLE');
  assert.equal(result.operational, true);
  assert.equal(result.capabilities.distributedDelivery, true);
});
