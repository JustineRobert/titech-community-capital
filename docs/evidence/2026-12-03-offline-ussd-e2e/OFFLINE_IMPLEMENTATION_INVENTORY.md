# Offline Implementation Inventory

## Canonical source map

| File / area | Observed responsibility | Execution finding |
|---|---|---|
| `frontend/src/offline/browserOutbox.js` | IndexedDB operation persistence and retrieval | Modified: v2 compound owner index and strict `(tenantId,userId,deviceId)` scoping |
| `frontend/src/hooks/useOfflineSync.js` | React orchestration for push/pull synchronization, retries and conflict status | Modified: all local queue reads/counts/updates/removals scoped to the current authenticated owner; enqueue requires user identity |
| `frontend/src/pages/meetings/Meetings.jsx` | Offline meeting-minutes local draft and retrieval | Modified: query only current tenant/user/device records |
| `backend/modules/offline/routes/offline-sync.routes.js` | Canonical versioned API route, auth/RBAC/feature flag/device/readiness gates | Existing canonical route retained; no bypass introduced |
| `backend/modules/offline/controllers/offlineSyncController.js` | HTTP validation and authenticated context passed to domain service | Existing server-side context remains authoritative |
| `backend/modules/offline/services/offlineSyncService.js` | Event validation, idempotency and canonical domain operation orchestration | Existing actor/tenant/device and financial readiness guards retained |
| `backend/modules/offline/services/offlineDeviceService.js` | Registered-device trust, signature and sequence controls | Exists; runtime readiness not proven in this environment |
| `frontend/src/services/api.js` | Existing tenant/device context helpers and authenticated HTTP client | Reused; no new token storage or auth authority introduced |
| `frontend/src/offline/syncService.js` | Legacy/unreferenced alternate sync implementation | Not promoted; preserve until import/runtime ownership review permits disposition |

## Changes made

1. IndexedDB database schema version advanced from 1 to 2.
2. Added a compound `owner` index over `tenantId`, `userId`, `deviceId`.
3. Added strict owner normalization and exact matching helpers.
4. Event creation now requires owner metadata, an idempotency key and object payload; ownership metadata is included before the event hash is calculated.
5. List/pending/count/update/remove operations require an owner context and cannot read or mutate another user's record by ID.
6. Synchronization hook scopes every relevant operation and rejects enqueue when the requested tenant/user differs from the active context.
7. Meetings page passes the current authenticated user along with current tenant/device when saving or listing local drafts.
8. Old unowned v1 events are not automatically attributed to a user. They are not exposed by the new owner index, and no destructive cleanup was run.

## Offline capability status

| Capability | Status | Evidence / caveat |
|---|---|---|
| IndexedDB store and versioned schema | SOURCE PRESENT; browser migration NOT RUN | `browserOutbox.js`; browser APIs unavailable in this execution |
| Tenant/user/device queue partition | SOURCE HARDENED; helper tests PASS | New owner index, strict APIs, 5 targeted tests |
| Persisted draft creation | SOURCE PRESENT; browser restart NOT VERIFIED | Meetings creates `MEETING_UPDATED` local draft; IndexedDB runtime not available |
| Queue retry/conflict orchestration | SOURCE PRESENT BUT HOOK NOT CURRENTLY MOUNTED; full integration NOT VERIFIED | `useOfflineSync.js`; source search found no active component consumer; backend readiness is fail-closed |
| Server idempotency | SOURCE PRESENT; operational readiness NOT PROVEN | Backend service and route guard require injected durable dependencies |
| Offline financial mutation | DISABLED / FAIL-CLOSED | No client-side ledger/payment settlement was introduced |
| Cross-account local storage isolation | SOURCE HARDENED; browser adversarial test NOT RUN | Exact owner scope at app API layer; not equivalent to encryption or same-origin XSS protection |
| Browser restart / device restart recovery | NOT RUN | Needs supported runtime/browser E2E |

## Security note

IndexedDB ownership metadata is an application-level partitioning and access-control mechanism, not encryption at rest and not a security boundary against same-origin script compromise. No claim of browser-storage encryption is made. Auth tokens remain under the existing auth architecture and are not stored in the offline outbox.
