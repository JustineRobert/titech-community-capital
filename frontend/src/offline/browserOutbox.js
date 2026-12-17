'use strict';

import { assertOfflinePayloadPrivacy } from '../../../shared/offline/sensitivePayloadPolicy.js';

const DATABASE_NAME = 'titech-offline-outbox';
const DATABASE_VERSION = 3;
const STORE_NAME = 'operations';
const OWNER_INDEX = 'owner';
const OWNER_IDEMPOTENCY_INDEX = 'ownerIdempotency';
const MAX_OPERATION_BYTES = 1024 * 1024;

const OWNER_FIELDS = Object.freeze(['tenantId', 'userId', 'deviceId']);

export function normalizeOfflineOwner(owner) {
  if (!owner || typeof owner !== 'object' || Array.isArray(owner)) {
    const error = new Error('A current tenant, authenticated user, and device owner are required for offline data.');
    error.code = 'OFFLINE_OWNER_REQUIRED';
    throw error;
  }

  const normalized = {};
  for (const field of OWNER_FIELDS) {
    const value = typeof owner[field] === 'string' ? owner[field].trim() : '';
    if (!value || value.length > 256) {
      const error = new Error(`A valid ${field} is required for offline data ownership.`);
      error.code = 'OFFLINE_OWNER_INVALID';
      throw error;
    }
    normalized[field] = value;
  }

  return Object.freeze(normalized);
}

export function matchesOfflineEventOwner(event, owner) {
  const normalized = normalizeOfflineOwner(owner);
  return OWNER_FIELDS.every((field) => String(event?.[field] || '') === normalized[field]);
}

function ownerKey(owner) {
  const normalized = normalizeOfflineOwner(owner);
  return OWNER_FIELDS.map((field) => normalized[field]);
}

function assertIndexedDb() {
  if (typeof indexedDB === 'undefined') {
    const error = new Error(
      'Durable offline storage is unavailable in this browser.'
    );
    error.code = 'OFFLINE_STORAGE_UNAVAILABLE';
    throw error;
  }
}

function ensureIndex(store, name, keyPath, options = {}) {
  if (!store.indexNames.contains(name)) {
    store.createIndex(name, keyPath, options);
  }
}

function openDatabase() {
  assertIndexedDb();

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(
      DATABASE_NAME,
      DATABASE_VERSION
    );

    request.onupgradeneeded = () => {
      const database = request.result;
      const transaction = request.transaction;
      const store = database.objectStoreNames.contains(STORE_NAME)
        ? transaction.objectStore(STORE_NAME)
        : database.createObjectStore(STORE_NAME, { keyPath: 'eventId' });

      ensureIndex(store, 'status', 'status');
      ensureIndex(store, 'createdAt', 'createdAt');
      // A compound owner index keeps another signed-in user's queued PII out
      // of the active account's synchronization and local-listing queries.
      ensureIndex(store, OWNER_INDEX, ['tenantId', 'userId', 'deviceId']);
      // Idempotency is scoped to the exact tenant/user/device owner. This is
      // intentionally non-unique so an upgrade never discards historical
      // operations; enqueue checks and refuses ambiguous legacy duplicates.
      ensureIndex(store, OWNER_IDEMPOTENCY_INDEX, [
        'tenantId', 'userId', 'deviceId', 'idempotencyKey',
      ]);
    };

    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Offline storage upgrade is blocked by another open TITech tab.'));
  });
}

function runTransaction(mode, callback) {
  return openDatabase().then(database => new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = database.transaction(STORE_NAME, mode);
    } catch (error) {
      database.close();
      reject(error);
      return;
    }

    const store = transaction.objectStore(STORE_NAME);
    let result;
    let operationError = null;

    transaction.oncomplete = () => {
      database.close();
      resolve(result);
    };
    transaction.onerror = () => {
      database.close();
      reject(operationError || transaction.error || new Error('Offline storage transaction failed.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(operationError || transaction.error || new Error('Offline storage transaction aborted.'));
    };

    try {
      result = callback(store, transaction, (error) => {
        operationError = error instanceof Error ? error : new Error(String(error));
        try { transaction.abort(); } catch { /* The transaction may already be inactive. */ }
      });
    } catch (error) {
      operationError = error;
      try { transaction.abort(); } catch { /* The transaction may already be inactive. */ }
    }
  }));
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function stableSerialize(value) {
  if (Array.isArray(value)) {
    return `[${value.map(stableSerialize).join(',')}]`;
  }

  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableSerialize(value[key])}`).join(',')}}`;
  }

  return JSON.stringify(value);
}

function cloneJsonObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    const error = new Error('Offline event payload must be a JSON object.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }

  const ancestors = new WeakSet();
  const validate = (item, depth = 0) => {
    if (depth > 64) {
      const error = new Error('Offline event payload exceeds the maximum nesting depth.');
      error.code = 'OFFLINE_EVENT_INVALID';
      throw error;
    }
    if (item === null || typeof item === 'string' || typeof item === 'boolean') return;
    if (typeof item === 'number') {
      if (!Number.isFinite(item)) {
        const error = new Error('Offline event payload numbers must be finite.');
        error.code = 'OFFLINE_EVENT_INVALID';
        throw error;
      }
      return;
    }
    if (typeof item !== 'object' || item instanceof Date) {
      const error = new Error('Offline event payload must contain only JSON-compatible values.');
      error.code = 'OFFLINE_EVENT_INVALID';
      throw error;
    }
    if (ancestors.has(item)) {
      const error = new Error('Offline event payload cannot contain circular references.');
      error.code = 'OFFLINE_EVENT_INVALID';
      throw error;
    }
    const prototype = Object.getPrototypeOf(item);
    if (!Array.isArray(item) && prototype !== Object.prototype && prototype !== null) {
      const error = new Error('Offline event payload must use plain JSON objects.');
      error.code = 'OFFLINE_EVENT_INVALID';
      throw error;
    }
    if (Object.getOwnPropertySymbols(item).length > 0) {
      const error = new Error('Offline event payload cannot contain symbol properties.');
      error.code = 'OFFLINE_EVENT_INVALID';
      throw error;
    }

    ancestors.add(item);
    if (Array.isArray(item)) {
      const unexpectedArrayKeys = Object.keys(item).filter((key) => {
        const index = Number(key);
        return !Number.isInteger(index) || index < 0 || index >= item.length || String(index) !== key;
      });
      if (unexpectedArrayKeys.length) {
        const error = new Error('Offline event payload arrays cannot contain custom properties.');
        error.code = 'OFFLINE_EVENT_INVALID';
        throw error;
      }
      for (let index = 0; index < item.length; index += 1) {
        const descriptor = Object.getOwnPropertyDescriptor(item, String(index));
        if (!descriptor || !Object.hasOwn(descriptor, 'value') || descriptor.get || descriptor.set) {
          const error = new Error('Offline event payload arrays cannot contain empty slots or accessors.');
          error.code = 'OFFLINE_EVENT_INVALID';
          throw error;
        }
        validate(descriptor.value, depth + 1);
      }
    } else {
      for (const key of Object.keys(item)) {
        const descriptor = Object.getOwnPropertyDescriptor(item, key);
        if (!descriptor || !Object.hasOwn(descriptor, 'value') || descriptor.get || descriptor.set) {
          const error = new Error('Offline event payload cannot contain accessor properties.');
          error.code = 'OFFLINE_EVENT_INVALID';
          throw error;
        }
        validate(descriptor.value, depth + 1);
      }
    }
    ancestors.delete(item);
  };

  validate(value);
  try {
    return JSON.parse(JSON.stringify(value));
  } catch (cause) {
    const error = new Error('Offline event payload could not be safely serialized.');
    error.code = 'OFFLINE_EVENT_INVALID';
    error.cause = cause;
    throw error;
  }
}

async function sha256(value) {
  const serialized = stableSerialize(value);

  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(serialized);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  const error = new Error('Web Crypto is required for offline event integrity.');
  error.code = 'OFFLINE_CRYPTO_UNAVAILABLE';
  throw error;
}

function createSecureEventId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  const error = new Error('Web Crypto is required to create a secure offline event identifier.');
  error.code = 'OFFLINE_CRYPTO_UNAVAILABLE';
  throw error;
}

const MUTABLE_EVENT_FIELDS = new Set(['status', 'attempts', 'lastError']);
const LOCAL_FAILURE_STATES = new Set(['FAILED', 'CONFLICT']);

function normalizeOfflineError(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return { message: value.slice(0, 500) };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    const error = new Error('Offline event error metadata must be a string or object.');
    error.code = 'OFFLINE_EVENT_UPDATE_INVALID';
    throw error;
  }
  return {
    ...(typeof value.code === 'string' ? { code: value.code.slice(0, 100) } : {}),
    ...(typeof value.message === 'string' ? { message: value.message.slice(0, 500) } : {}),
    ...(typeof value.retryable === 'boolean' ? { retryable: value.retryable } : {}),
    ...(Number.isSafeInteger(value.statusCode) ? { statusCode: value.statusCode } : {}),
  };
}

/**
 * The local outbox is an append-only event envelope. Only delivery metadata
 * may change locally; event identity, ownership, payload, idempotency and hash
 * are immutable. A local client cannot mark an event as server-synced.
 */
export function normalizeOfflineEventUpdates(updates = {}) {
  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
    const error = new Error('Offline event updates must be an object.');
    error.code = 'OFFLINE_EVENT_UPDATE_INVALID';
    throw error;
  }
  const forbidden = Object.keys(updates).filter((field) => !MUTABLE_EVENT_FIELDS.has(field));
  if (forbidden.length) {
    const error = new Error(`Offline event identity and payload fields cannot be changed: ${forbidden.join(', ')}.`);
    error.code = 'OFFLINE_EVENT_IMMUTABLE';
    throw error;
  }
  const status = String(updates.status || '').trim().toUpperCase();
  if (!LOCAL_FAILURE_STATES.has(status)) {
    const error = new Error('Only server-reported FAILED or CONFLICT states may be stored locally.');
    error.code = 'OFFLINE_EVENT_STATUS_INVALID';
    throw error;
  }
  const normalized = { status };
  if (Object.hasOwn(updates, 'attempts')) {
    if (!Number.isSafeInteger(updates.attempts) || updates.attempts < 0 || updates.attempts > 1000) {
      const error = new Error('Offline event attempts must be an integer between 0 and 1000.');
      error.code = 'OFFLINE_EVENT_UPDATE_INVALID';
      throw error;
    }
    normalized.attempts = updates.attempts;
  }
  if (Object.hasOwn(updates, 'lastError')) normalized.lastError = normalizeOfflineError(updates.lastError);
  return Object.freeze(normalized);
}

function canonicalOfflineEventEnvelope(event) {
  const envelope = { ...event };
  delete envelope.eventHash;
  delete envelope.status;
  delete envelope.attempts;
  delete envelope.createdAt;
  delete envelope.updatedAt;
  delete envelope.lastError;
  return envelope;
}

export async function verifyOfflineEventIntegrity(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event)
    || !/^[a-f0-9]{64}$/i.test(String(event.eventHash || ''))) {
    return false;
  }
  const calculated = await sha256(canonicalOfflineEventEnvelope(event));
  return calculated === String(event.eventHash).toLowerCase();
}

async function validateQueuedEvent(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) {
    const error = new Error('An offline event object is required.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  normalizeOfflineOwner(event);
  if (typeof event.eventId !== 'string' || !event.eventId.trim()
    || typeof event.eventType !== 'string' || !event.eventType.trim() || event.eventType.length > 120
    || event.eventVersion !== 1
    || typeof event.idempotencyKey !== 'string' || !event.idempotencyKey.trim() || event.idempotencyKey.length > 160
    || !/^[a-f0-9]{64}$/i.test(String(event.eventHash || ''))
    || !event.payload || typeof event.payload !== 'object' || Array.isArray(event.payload)) {
    const error = new Error('Offline event identity, version, payload or integrity metadata is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  assertOfflinePayloadPrivacy(event.payload);
  if (!Number.isFinite(Date.parse(event.occurredAt || ''))) {
    const error = new Error('Offline event occurrence time is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (event.aggregateType !== null && event.aggregateType !== undefined
    && (typeof event.aggregateType !== 'string' || event.aggregateType.length > 120)) {
    const error = new Error('Offline event aggregate type is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (event.aggregateId !== null && event.aggregateId !== undefined
    && (typeof event.aggregateId !== 'string' || event.aggregateId.length > 256)) {
    const error = new Error('Offline event aggregate ID is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (event.sequenceNumber !== null && event.sequenceNumber !== undefined
    && (!Number.isSafeInteger(event.sequenceNumber) || event.sequenceNumber < 0)) {
    const error = new Error('Offline event sequence number is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (!(await verifyOfflineEventIntegrity(event))) {
    const error = new Error('Offline event integrity check failed; the immutable envelope was changed.');
    error.code = 'OFFLINE_EVENT_INTEGRITY_FAILED';
    throw error;
  }
  return event;
}

export async function createOfflineEvent({
  eventType,
  payload = {},
  tenantId,
  deviceId,
  userId,
  aggregateType = null,
  aggregateId = null,
  sequenceNumber = null,
  idempotencyKey,
}) {
  const owner = normalizeOfflineOwner({ tenantId, userId, deviceId });
  if (!eventType || typeof eventType !== 'string' || !eventType.trim() || eventType.trim().length > 120
    || !idempotencyKey || typeof idempotencyKey !== 'string' || !idempotencyKey.trim() || idempotencyKey.trim().length > 160) {
    const error = new Error(
      'eventType and idempotencyKey are required.'
    );
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  const safePayload = cloneJsonObject(payload);
  assertOfflinePayloadPrivacy(safePayload);
  if (aggregateType !== null && aggregateType !== undefined
    && (typeof aggregateType !== 'string' || aggregateType.length > 120)) {
    const error = new Error('Offline event aggregate type is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (aggregateId !== null && aggregateId !== undefined
    && (typeof aggregateId !== 'string' || aggregateId.length > 256)) {
    const error = new Error('Offline event aggregate ID is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (sequenceNumber !== null && sequenceNumber !== undefined
    && (!Number.isSafeInteger(sequenceNumber) || sequenceNumber < 0)) {
    const error = new Error('Offline event sequence number is invalid.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }

  const event = {
    eventId: createSecureEventId(),
    eventType: String(eventType).trim(),
    eventVersion: 1,
    ...owner,
    aggregateType,
    aggregateId,
    sequenceNumber,
    idempotencyKey: String(idempotencyKey).trim(),
    payload: safePayload,
    occurredAt: new Date().toISOString(),
  };

  if (new TextEncoder().encode(stableSerialize(event)).byteLength > MAX_OPERATION_BYTES) {
    const error = new Error('Offline event exceeds the permitted payload size.');
    error.code = 'OFFLINE_EVENT_TOO_LARGE';
    throw error;
  }

  const eventHash = await sha256(event);
  const record = {
    ...event,
    eventHash,
    status: 'PENDING',
    attempts: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    lastError: null,
  };

  if (new TextEncoder().encode(stableSerialize(record)).byteLength > MAX_OPERATION_BYTES) {
    const error = new Error('Offline event exceeds the permitted payload size.');
    error.code = 'OFFLINE_EVENT_TOO_LARGE';
    throw error;
  }

  return record;
}

export async function enqueueOfflineEvent(event) {
  await validateQueuedEvent(event);
  const owner = normalizeOfflineOwner(event);
  let accepted = event;
  await runTransaction('readwrite', (store, transaction, abort) => {
    const existingRequest = store.index(OWNER_IDEMPOTENCY_INDEX).getAll([
      owner.tenantId, owner.userId, owner.deviceId, event.idempotencyKey,
    ]);
    existingRequest.onsuccess = () => {
      const matches = existingRequest.result || [];
      if (matches.length > 1) {
        const error = new Error('Legacy duplicate idempotency keys require controlled reconciliation before enqueue can continue.');
        error.code = 'OFFLINE_IDEMPOTENCY_LEGACY_DUPLICATE';
        abort(error);
        return;
      }
      if (matches.length === 1) {
        const existing = matches[0];
        if (existing.eventId === event.eventId && existing.eventHash === event.eventHash) {
          accepted = existing;
          return;
        }
        const error = new Error('This offline idempotency key is already bound to a different immutable event.');
        error.code = 'OFFLINE_IDEMPOTENCY_CONFLICT';
        abort(error);
        return;
      }
      const addRequest = store.add(event);
      addRequest.onerror = (requestEvent) => {
        requestEvent.preventDefault();
        const error = new Error('This offline event ID already exists and cannot be overwritten.');
        error.code = 'OFFLINE_EVENT_ID_CONFLICT';
        abort(error);
      };
    };
    existingRequest.onerror = () => abort(existingRequest.error || new Error('Offline idempotency lookup failed.'));
  });
  return accepted;
}

export async function listOfflineEvents({ limit = 50, owner } = {}) {
  const key = ownerKey(owner);
  const events = await runTransaction('readonly', store => requestResult(store.index(OWNER_INDEX).getAll(key)));
  return events
    .sort((left, right) => left.createdAt - right.createdAt)
    .slice(0, Math.max(0, Number.isFinite(limit) ? Math.floor(limit) : 50));
}

export async function getPendingOfflineEvents({ limit = 50, owner } = {}) {
  const events = await listOfflineEvents({ limit: Number.MAX_SAFE_INTEGER, owner });
  return events
    .filter(event => event.status === 'PENDING' || event.status === 'FAILED')
    .slice(0, Math.max(0, Number.isFinite(limit) ? Math.floor(limit) : 50));
}

export async function updateOfflineEvent(eventId, updates, { owner } = {}) {
  const normalizedOwner = normalizeOfflineOwner(owner);
  const normalizedUpdates = normalizeOfflineEventUpdates(updates);
  let next = null;

  await runTransaction('readwrite', store => {
    const request = store.get(eventId);
    request.onsuccess = () => {
      if (request.result && matchesOfflineEventOwner(request.result, normalizedOwner)) {
        next = {
          ...request.result,
          ...normalizedUpdates,
          updatedAt: Date.now(),
        };
        // Ownership fields are immutable local queue metadata.
        for (const field of OWNER_FIELDS) next[field] = normalizedOwner[field];
        store.put(next);
      }
    };
  });

  return next;
}

export async function removeOfflineEvent(eventId, { owner } = {}) {
  const normalizedOwner = normalizeOfflineOwner(owner);
  let removed = false;

  await runTransaction('readwrite', store => {
    const request = store.get(eventId);
    request.onsuccess = () => {
      if (request.result && matchesOfflineEventOwner(request.result, normalizedOwner)) {
        store.delete(eventId);
        removed = true;
      }
    };
  });

  return removed;
}

export async function countOfflineEvents({ owner } = {}) {
  const key = ownerKey(owner);
  return runTransaction('readonly', store => requestResult(store.index(OWNER_INDEX).count(key)));
}
