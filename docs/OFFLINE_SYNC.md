# Offline Synchronization

Offline state is never financial finality. The supported lifecycle is LOCAL_ONLY → PENDING_SYNC → SYNCING → SERVER_ACCEPTED/SERVER_REJECTED → CONFIRMATION/CONFLICT/REQUIRES_REVIEW.

Operations use durable local queues, deterministic IDs, idempotency keys, retries, conflict detection and user-visible synchronization state. A local queue entry is not a final settlement.

## 2026-09-22 financial-state rule

Offline workflow states are explicit:

`LOCAL_ONLY`, `PENDING_SYNC`, `SYNCING`, `SERVER_ACCEPTED`, `SERVER_REJECTED`, `CONFLICT`, `REQUIRES_REVIEW`, `CONFIRMED`.

`LOCAL_ONLY` and `PENDING_SYNC` are never financial settlement states. A device may record intent offline, but server acceptance and provider/ledger finality must be confirmed before the UI presents money as settled.


## 2026-12-12 browser outbox integrity hardening

The browser IndexedDB outbox now uses database schema version 3. The upgrade adds a compound owner index and an owner-scoped idempotency index without deleting or rewriting existing queue records. Enqueue looks up the `(tenantId, userId, deviceId, idempotencyKey)` tuple in the same read-write transaction, returns the already stored event only when both the event ID and hash match, and rejects conflicting or ambiguous legacy duplicates. New event IDs require Web Crypto; there is no `Math.random()` fallback.

The event payload is copied and restricted to bounded, finite JSON-compatible values before it is hashed. Enqueue rechecks the immutable event hash against the same client/server envelope contract. Local updates are limited to delivery metadata (`status`, `attempts`, and a small allow-list of error fields); local code cannot rewrite the event owner, payload, idempotency key or hash, and cannot mark an event `SYNCED`. Server-accepted or duplicate-accepted events are removed from the pending local queue only after the response is received. A local queue record, retry, successful HTTP request or provider acceptance is not settlement evidence.

This is **client-side outbox hardening**, not completion of the server sync protocol. The backend readiness check remains `NOT_READY` while per-event device signature verification, durable idempotency reservation, atomic event/receipt/financial persistence and canonical financial/reconciliation adapters are unavailable. Keep `TITECH_OFFLINE_SYNC_ENABLED=false` and `TITECH_OFFLINE_RECONCILIATION_ENABLED=false`; the server must continue to reject sync until the full readiness contract passes.

IndexedDB is browser-local persistence and is not made at-rest encrypted by this change. Do not place national identity numbers, refugee/asylum credential numbers or scans, medical/claims evidence, insurer documents, secrets, or other restricted identity/financial data in the offline queue unless an independently reviewed device-encryption, key-management, consent, retention and remote-wipe design has been approved. Prefer opaque references to protected server-side documents.

---

## 2026-12-17 — local-data field policy hardening

The shared `shared/offline/sensitivePayloadPolicy.js` policy is now applied by the browser outbox and the canonical server synchronization validator. It rejects known high-risk credential, identity-document, refugee/asylum, biometric, medical/claims, card-security, contact and raw-document field names before local persistence and again before server acceptance. A rejected value is not copied into the policy error; only a safe field path and error code are returned.

**Important:** this is a field-name deny-list, not encryption, content inspection or a guarantee that arbitrary free text is safe. IndexedDB remains unencrypted at rest under this implementation. Do not put sensitive identifiers, documents, medical/claims evidence, credentials, private contact details or confidential financial data into offline payloads. Use opaque references and minimum operational data. See [`docs/security/OFFLINE_LOCAL_DATA_BOUNDARY.md`](security/OFFLINE_LOCAL_DATA_BOUNDARY.md).

No release flag was enabled. The offline server remains `NOT_READY` until its injected device, durable idempotency, transaction, financial processor, receipt and reconciliation dependencies pass database-backed integration and browser E2E tests. Local capture is never proof of server acceptance, payment, settlement, ledger posting or reconciliation.
