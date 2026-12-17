# USSD and offline architecture / gap register

## Canonical flow

Web/PWA, USSD and offline devices remain transport/channel adapters. They must call the same server-authoritative identity, tenant, consent, financial-intent, payment, transaction, ledger, receipt, reconciliation and audit services. A channel-specific event is not a separate financial authority.

## USSD

| Requirement | Current finding | State |
|---|---|---|
| Canonical callback route | `POST /api/v1/channels/ussd/providers/:providerCode/callback`, mounted once from `backend/routes/index.js` | Source present |
| Callback authentication | Route invokes provider adapter verification before normalization | Contract only; no real adapter |
| Provider allowlist | `TITECH_USSD_ENABLED_PROVIDERS`, empty in templates | Disabled by default |
| Domain orchestration | Route requires `ussdChannelService.handleCallback` | No canonical implementation/configuration found in active source search |
| Session store | Legacy `ussdSessionService`/`ussdService` remain outside active ESM callback boundary | Not wired |
| Provider-specific protocol | No verified MTN/Airtel/aggregator protocol implementation | BLOCKED_EXTERNAL |
| Financial USSD | Separate flag passed to service | Disabled; no settlement path |

## Offline

| Requirement | Current finding | State |
|---|---|---|
| Browser queue | IndexedDB schema v3; owner partition; idempotency lookup; SHA-256 integrity | Source present |
| Local data at rest | No encryption in the active browser outbox | Security limitation |
| Local payload policy | Shared high-risk field-name deny-list now runs on browser create/revalidation and server event validation | Applied; tests pass; not content scanning |
| Device trust | Device service source includes registration, challenge/credential/signature and revocation methods | Integration not proven |
| Server sync | Controller/service/routes exist; readiness requires several injected canonical dependencies | NOT_READY when unconfigured |
| Durable idempotency | Explicit requirement in service readiness | Not configured/proven in this run |
| Financial atomicity | Atomic processor/transaction-boundary requirements are checked | Not configured/proven in this run |
| Reconciliation | Dependency required by readiness | Not configured/proven in this run |
| Cross-channel proof | No browser/database-backed web-USSD-offline test executed | NOT VERIFIED |

## Critical gaps

1. Wire a real, audited `ussdChannelService` into the existing service composition without reviving legacy CommonJS routes.
2. Obtain the signed provider/aggregator contract, shortcode, callback requirements, test credentials, SIMs and written UAT authorization for each network.
3. Compose the existing offline device and sync services with canonical Mongoose models, a durable atomic idempotency store, audit/receipt services, transaction boundary, financial event processor and reconciliation service.
4. Run transaction-capable MongoDB and Redis integration tests, including concurrent sync, lost acknowledgement, process restart, device revocation and tenant/member isolation.
5. Run actual Playwright/PWA E2E and cross-channel replay tests.
6. Resolve local storage confidentiality with a reviewed encryption/key lifecycle or strictly constrain offline data to non-sensitive minimal operational references. The current field-name guard is only partial mitigation.
