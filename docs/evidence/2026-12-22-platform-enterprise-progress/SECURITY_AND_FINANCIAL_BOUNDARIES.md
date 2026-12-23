# Security, privacy and financial boundaries

## Preserved architecture contracts

The reviewed source retains the existing React/Vite, Express ESM, Mongoose/MongoDB and Redis stack; canonical JWT access and HttpOnly refresh-cookie authentication; existing refresh/session synchronization; server-side RBAC and tenant authorization; action-based permission middleware; existing payment orchestration, ledger, reconciliation, audit and health/readiness routes. No duplicate authentication, tenant or financial authority was added by this archive-local evidence update.

## Verified source-level controls

- RBAC static gate passes.
- Financial static gate passes across 12 canonical files.
- Group wallet source tests enforce membership-scoped visibility and prevent synthetic zero balances.
- Missing financial-account mapping remains fail-closed through `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED` in the group policy path.
- USSD callback code requires the explicit enable flag, provider allowlist, provider adapter verification/normalization/serialization, and existing `ussdChannelService`. Tenant/member identity is resolved by server-side services, not copied from provider payload.
- Offline sync routes require auth, tenant scope, `offline:sync:submit`, `TITECH_OFFLINE_SYNC_ENABLED`, device authentication and the canonical sync-readiness checks.
- Offline outbox tests reject selected credential/government-ID/sensitive-document field names and prevent rewriting event identity or faking server acknowledgement. This is a guard, not encryption or free-text inspection.
- MindCare policy is fail-closed and explicitly resolves `productionApproved:false`.
- UbuntuFloat capability registry disables advance intake, provider mapping, credit approval, live disbursement, repayment collection and live transfer capabilities until dependencies/authorities exist.

## Not proven in this environment

No live MongoDB transaction/replica-set, Redis outage/recovery or multi-instance integration; no authenticated cross-tenant adversarial browser/API E2E; no live payment/provider callback or settlement; no balanced provider-backed journal/reconciliation; no security penetration test; no private document storage/clamd integration; no production secret/config review. Passing static gates do not prove these runtime controls.

## Data protection and service boundaries

- MindCare's public page is information/discovery only; no clinical patient intake, diagnosis, appointment, case management, treatment or crisis service is established by the source reviewed. Clinical decisions must remain with qualified/authorized professionals.
- Do not expose clinical information to financial institutions, lenders, SACCOs or general platform roles; do not use clinical data for lending/credit scoring.
- Refugee/host-community onboarding is institution/partner-led. A software path does not verify an institution, authorize insurer distribution or grant coverage/underwriting powers.
- UbuntuFloat position observations must not be presented as provider-confirmed balances; its capability registry currently classifies them as unverified and unavailable for settlement.
- Never mark provider acceptance as settlement. Ambiguous provider timeouts remain UNKNOWN until authoritative status/settlement evidence exists.

`productionApproved=false` remains mandatory.
