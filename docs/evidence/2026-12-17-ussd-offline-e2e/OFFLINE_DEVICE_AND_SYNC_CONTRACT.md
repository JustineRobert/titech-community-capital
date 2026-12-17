# Offline device and sync contract

## Existing source contract

- Browser outbox: IndexedDB database `titech-offline-outbox`, schema version 3, owner index `(tenantId,userId,deviceId)`, owner-scoped idempotency lookup and SHA-256 immutable event envelope.
- Client owner is resolved from active tenant, authenticated user and device context; missing owner fields fail.
- The client may update only local delivery metadata and cannot mark an event server-synced.
- Server endpoint family is under authenticated `/api/v1/offline` routes, with tenant authorization, capability flag, `offline:sync:submit` permission, device authentication and service-readiness checks.
- Server validates tenant/device context and event hash; device service has registration, trust/suspension/revocation, sequence and signature methods in source.
- Offline financial events require the canonical transaction boundary/financial processor and fail closed when missing.

## State semantics

`LOCAL_ONLY → PENDING_SYNC → SYNCING → SERVER_ACCEPTED / SERVER_REJECTED → CONFIRMATION / CONFLICT / REQUIRES_REVIEW`.

Payment states remain separate: provider acceptance is not settlement; `UNKNOWN` remains unresolved; only verified settlement evidence and the canonical financial workflow can lead to posting/reconciliation.

## Payload boundary

Use minimal operational references and opaque server IDs. The shared `sensitivePayloadPolicy` rejects known prohibited field names in both browser and server code. It does not inspect free-text or encrypt browser storage. Do not queue national identity/refugee/asylum documents, credentials, medical/claims data, private contacts or card/payment secrets. The local minutes screen has an explicit unencrypted-storage notice; only trusted private devices should be used, and free-text should not contain sensitive personal data.

## Server readiness dependencies

The `OfflineSyncService.readiness()` checks for models, cursor, durable atomic idempotency reservation, receipt service, device authentication/signature verification, transaction boundary, atomic offline financial processor and reconciliation service. A missing dependency keeps status `NOT_READY` and the endpoint returns service unavailable. This is correct fail-closed behavior, not proof of an operational sync workflow.
