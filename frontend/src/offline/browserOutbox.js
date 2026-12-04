'use strict';

const DATABASE_NAME = 'titech-offline-outbox';
const DATABASE_VERSION = 2;
const STORE_NAME = 'operations';
const OWNER_INDEX = 'owner';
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

    try {
      result = callback(store);
    } catch (error) {
      database.close();
      reject(error);
      return;
    }

    transaction.oncomplete = () => {
      database.close();
      resolve(result);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Offline storage transaction aborted.'));
    };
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
  if (!eventType || !idempotencyKey || typeof idempotencyKey !== 'string' || !idempotencyKey.trim()) {
    const error = new Error(
      'eventType and idempotencyKey are required.'
    );
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    const error = new Error('Offline event payload must be an object.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }

  const event = {
    eventId: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    eventType: String(eventType).trim(),
    eventVersion: 1,
    ...owner,
    aggregateType,
    aggregateId,
    sequenceNumber,
    idempotencyKey: String(idempotencyKey).trim(),
    payload,
    occurredAt: new Date().toISOString(),
  };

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
  normalizeOfflineOwner(event);
  if (!event?.eventId || !event?.idempotencyKey) {
    const error = new Error('A stable event ID and idempotency key are required.');
    error.code = 'OFFLINE_EVENT_INVALID';
    throw error;
  }
  return runTransaction('readwrite', store => {
    store.put(event);
    return event;
  });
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
  let next = null;

  await runTransaction('readwrite', store => {
    const request = store.get(eventId);
    request.onsuccess = () => {
      if (request.result && matchesOfflineEventOwner(request.result, normalizedOwner)) {
        next = {
          ...request.result,
          ...updates,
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
