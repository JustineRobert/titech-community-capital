# API and Data Contracts

## Offline outbox v2

Each newly created offline event includes:

- `eventId` — stable event ID.
- `eventType`, `eventVersion`.
- `tenantId`, `userId`, `deviceId` — local owner binding that must agree with authenticated server context.
- `idempotencyKey`.
- `aggregateType`, `aggregateId`, optional sequence metadata.
- `payload`, `occurredAt` and deterministic `eventHash`.
- Delivery metadata such as status, attempt count, timestamps and last error.

IndexedDB `operations` store remains canonical for local queue items. Database version 2 adds compound index `owner` with key path `['tenantId','userId','deviceId']`.

The browser storage API now requires owner context for:

- `listOfflineEvents({ limit, owner })`
- `getPendingOfflineEvents({ limit, owner })`
- `countOfflineEvents({ owner })`
- `updateOfflineEvent(eventId, updates, { owner })`
- `removeOfflineEvent(eventId, { owner })`

`createOfflineEvent` and `enqueueOfflineEvent` require all three owner fields. Missing owner fails closed. The server remains authoritative and must not grant rights based on client-supplied tenant/user/device metadata.

## Server-side sync contract

The existing canonical HTTP controller derives tenant, actor and device context from authenticated middleware and verified headers. Event tenant/device fields are checked against that context. For meeting drafts, event user ID must match authenticated actor ID. The backend route also requires offline capability enablement, `offline:sync:submit`, device authentication and a strictly proven readiness state.

The browser sends event batches to the existing configured `/api/v1/offline/sync` endpoint through the existing authenticated API client. This execution did not alter API routing or make the backend ready.

## USSD contract

The existing provider-neutral callback contract requires an adapter to verify provider callback authenticity, normalize the provider request and serialize the provider-specific response. The route/service must be explicitly enabled and injected. Provider-specific signature semantics, payloads and response formats must come from that provider's actual contract.

## Financial contract

No offline/USSD shortcut bypasses the canonical path:

`Institution/Tenant → Member/Group → Consent → Intent → Instruction → Provider Attempt → Verified Outcome → Settlement Evidence → FinancialTransaction → Double-entry Ledger → Receipt → Outbox → Reconciliation → Audit/Period Close`.

Offline or USSD acceptance is not proof of settlement. A pending or unknown provider outcome remains pending/unknown; there is no local balance or ledger mutation.
