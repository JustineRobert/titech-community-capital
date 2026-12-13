import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createOfflineEvent,
  matchesOfflineEventOwner,
  normalizeOfflineOwner,
  normalizeOfflineEventUpdates,
  verifyOfflineEventIntegrity,
} from '../../frontend/src/offline/browserOutbox.js';

const owner = Object.freeze({
  tenantId: 'tenant-a',
  userId: 'user-a',
  deviceId: 'device-a',
});

test('offline queue owner requires tenant, user and device context', () => {
  assert.throws(
    () => normalizeOfflineOwner({ tenantId: 'tenant-a', userId: 'user-a' }),
    error => error?.code === 'OFFLINE_OWNER_INVALID'
  );
  assert.throws(
    () => normalizeOfflineOwner(null),
    error => error?.code === 'OFFLINE_OWNER_REQUIRED'
  );
});

test('offline queue owner is normalized and bounded', () => {
  assert.deepEqual(normalizeOfflineOwner({
    tenantId: ' tenant-a ',
    userId: ' user-a ',
    deviceId: ' device-a ',
  }), owner);
  assert.throws(
    () => normalizeOfflineOwner({ ...owner, userId: 'x'.repeat(257) }),
    error => error?.code === 'OFFLINE_OWNER_INVALID'
  );
});

test('offline events match only the exact tenant, user and device owner', () => {
  const event = { eventId: 'evt-1', ...owner };
  assert.equal(matchesOfflineEventOwner(event, owner), true);
  assert.equal(matchesOfflineEventOwner(event, { ...owner, userId: 'user-b' }), false);
  assert.equal(matchesOfflineEventOwner(event, { ...owner, tenantId: 'tenant-b' }), false);
  assert.equal(matchesOfflineEventOwner(event, { ...owner, deviceId: 'device-b' }), false);
  assert.equal(matchesOfflineEventOwner({ eventId: 'legacy-event' }, owner), false);
});

test('new offline events carry immutable ownership metadata and an integrity hash', async () => {
  const event = await createOfflineEvent({
    eventType: 'MEETING_UPDATED',
    payload: { meetingId: 'meeting-1', operation: 'MINUTES_DRAFTED' },
    ...owner,
    idempotencyKey: 'idem-meeting-1',
  });

  assert.equal(matchesOfflineEventOwner(event, owner), true);
  assert.match(event.eventHash, /^[a-f0-9]{64}$/);
  assert.equal(event.status, 'PENDING');
  assert.equal(event.idempotencyKey, 'idem-meeting-1');
});

test('offline event creation rejects missing ownership and non-object payloads', async () => {
  await assert.rejects(
    createOfflineEvent({ eventType: 'MEETING_UPDATED', payload: {}, idempotencyKey: 'idem-1' }),
    error => error?.code === 'OFFLINE_OWNER_INVALID'
  );
  await assert.rejects(
    createOfflineEvent({ eventType: 'MEETING_UPDATED', payload: [], ...owner, idempotencyKey: 'idem-2' }),
    error => error?.code === 'OFFLINE_EVENT_INVALID'
  );
});


test('offline event payload is copied as bounded JSON and cannot be changed after hashing', async () => {
  const payload = { meetingId: 'meeting-1', details: { minutes: 'Draft' } };
  const event = await createOfflineEvent({
    eventType: 'MEETING_UPDATED',
    payload,
    ...owner,
    idempotencyKey: 'idem-immutable-1',
  });

  payload.details.minutes = 'Changed outside the outbox';
  assert.equal(event.payload.details.minutes, 'Draft');
  assert.equal(await verifyOfflineEventIntegrity(event), true);
  assert.equal(await verifyOfflineEventIntegrity({
    ...event,
    payload: { ...event.payload, details: { minutes: 'Tampered' } },
  }), false);
});

test('offline event payload rejects non-JSON, circular and non-finite values', async () => {
  const circular = {};
  circular.self = circular;
  const invalidPayloads = [
    { amount: Number.NaN },
    { amount: Infinity },
    { value: undefined },
    circular,
    { when: new Date() },
  ];
  for (let index = 0; index < invalidPayloads.length; index += 1) {
    await assert.rejects(
      createOfflineEvent({
        eventType: 'MEETING_UPDATED',
        payload: invalidPayloads[index],
        ...owner,
        idempotencyKey: `idem-invalid-${index}`,
      }),
      error => error?.code === 'OFFLINE_EVENT_INVALID'
    );
  }
});

test('local queue updates cannot rewrite event identity or falsely mark server acknowledgement', () => {
  assert.deepEqual(normalizeOfflineEventUpdates({
    status: 'FAILED',
    attempts: 2,
    lastError: { code: 'NETWORK_TIMEOUT', message: 'Try again', internal: 'discarded' },
  }), {
    status: 'FAILED',
    attempts: 2,
    lastError: { code: 'NETWORK_TIMEOUT', message: 'Try again' },
  });
  assert.throws(
    () => normalizeOfflineEventUpdates({ status: 'SYNCED' }),
    error => error?.code === 'OFFLINE_EVENT_STATUS_INVALID'
  );
  assert.throws(
    () => normalizeOfflineEventUpdates({ status: 'FAILED', payload: { forged: true } }),
    error => error?.code === 'OFFLINE_EVENT_IMMUTABLE'
  );
  assert.throws(
    () => normalizeOfflineEventUpdates({ status: 'FAILED', tenantId: 'other-tenant' }),
    error => error?.code === 'OFFLINE_EVENT_IMMUTABLE'
  );
  assert.throws(
    () => normalizeOfflineEventUpdates({ status: 'CONFLICT', attempts: 1.5 }),
    error => error?.code === 'OFFLINE_EVENT_UPDATE_INVALID'
  );
});
