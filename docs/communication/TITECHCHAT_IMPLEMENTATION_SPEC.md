# TITechChat implementation specification — 10 December 2026

## Identity and guardrails

- Product: **TITech Community Capital**
- Organization: **TITECH CAPITAL - SMC LTD.**
- Tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**

TITechChat is a communication capability. It is not a wallet, payment processor, transaction authority, ledger, or source of financial truth. It must use the existing authenticated user, trusted tenant, RBAC, MongoDB, audit, Redis and single Socket.IO infrastructure. No independent authentication or tenant authority is introduced.

## Implemented in this source update

- Protected `/chat` route inside the existing protected application layout; public `/chat-with-titech` remains the separate guided FAQ.
- Authenticated `GET` and `POST` routes under `/api/v1/chat`, mounted in `backend/routes/index.js` after the canonical authentication and tenant middleware.
- Tenant/membership-scoped direct conversations using the existing `Conversation` model and `findOrCreateDM` method.
- Tenant/membership-scoped message history using the existing `Message` model.
- Text message creation through a single ESM domain service, with server-derived sender identity, a required idempotency key, transactional persistence, conversation activity/unread updates and `MessageAudit` records.
- Author-only edit and soft-delete operations with audit records.
- Read-state updates with audit records and schema validation.
- Conversation search scoped to the authenticated tenant and membership.
- Socket.IO handshake authentication through the existing persisted identity/session-version logic.
- Conversation room joins and typing events are validated against current tenant and membership; room names include tenant and conversation identifiers.
- Message writes occur through REST only; Socket.IO is used for distribution, not as a second message-writing authority.
- All frontend Chat API consumers use the platform's shared API client and versioned `/api/v1/chat` paths.
- Message requests receive stable client idempotency identifiers.
- Chat is fail-closed by default. Backend `TITECH_CHAT_ENABLED` and frontend `VITE_TITECH_CHAT_ENABLED` must both be explicitly set to `true` in a non-production verification environment after review. The source change does not turn the feature on in production.

## Current supported scope

| Capability | Source status |
|---|---|
| Protected member workspace | Implemented; browser verification not run |
| Direct one-to-one conversation | Implemented; database verification not run |
| Persistent text message | Implemented; transaction-capable MongoDB required |
| Idempotency | Implemented in service/schema; additive index migration not executed |
| Tenant and membership checks | Implemented at route and service boundaries; runtime abuse tests not run |
| Read state | Basic per-message read updates and conversation unread counters implemented; runtime verification not run |
| Edit/delete | Author-only edit and soft deletion implemented; browser verification not run |
| Search | Tenant and membership-scoped text search implemented; performance not measured |
| Group conversation creation | Disabled; canonical group moderator/membership policy has not been integrated into Chat creation |
| Attachments | Disabled with an explicit unavailable response until private object storage, malware scanning and authorization are verified |
| Delivery receipts | Not implemented/verified |
| Presence for other members | Not implemented/verified by this Chat update |
| Notifications | Not integrated/verified |
| Redis multi-instance fan-out | Blocked; adapter dependency/configuration is absent |
| Multi-user browser E2E | Blocked; no executed evidence is available |

## Release rule

The current Chat production gate is **BLOCKED**: six of eight source checks pass; Redis Socket.IO adapter and authenticated multi-user browser E2E remain blocked. `productionApproved` remains `false`. Do not set either Chat feature flag in production until the release readiness document's blockers and all operational gates have been closed.
