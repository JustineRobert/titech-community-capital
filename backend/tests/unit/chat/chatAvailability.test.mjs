import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveChatAvailability } from '../../../modules/chat/chatAvailability.js';

test('Chat remains unavailable and non-retryable when the server release gate is closed', () => {
  const result = resolveChatAvailability({
    enabled: false,
    persistenceReady: true,
    socketReady: true,
    redisReady: true,
    distributedDeliveryReady: true,
  });

  assert.equal(result.status, 'DISABLED');
  assert.equal(result.reasonCode, 'CHAT_RELEASE_GATE_CLOSED');
  assert.equal(result.canUse, false);
  assert.equal(result.retryable, false);
  assert.equal(result.retryAfterMs, null);
  assert.equal(result.capabilities.groupMessages, false);
  assert.equal(result.capabilities.attachments, false);
});

test('Chat reports dependency failures as retryable without claiming availability', () => {
  const result = resolveChatAvailability({
    enabled: true,
    persistenceReady: false,
    socketReady: true,
    redisReady: false,
    distributedDeliveryReady: false,
  });

  assert.equal(result.status, 'DEPENDENCY_UNAVAILABLE');
  assert.equal(result.canUse, false);
  assert.equal(result.retryable, true);
  assert.equal(result.retryAfterMs, 10_000);
  assert.equal(result.capabilities.directMessages, false);
});

test('Chat exposes direct messages only in available/degraded operation and never enables group chat or attachments', () => {
  const result = resolveChatAvailability({
    enabled: true,
    persistenceReady: true,
    socketReady: true,
    redisReady: false,
    distributedDeliveryReady: false,
  });

  assert.equal(result.status, 'DEGRADED');
  assert.equal(result.canUse, true);
  assert.equal(result.retryable, true);
  assert.equal(result.capabilities.directMessages, true);
  assert.equal(result.capabilities.realTimeDelivery, true);
  assert.equal(result.capabilities.distributedDelivery, false);
  assert.equal(result.capabilities.groupMessages, false);
  assert.equal(result.capabilities.attachments, false);
});
