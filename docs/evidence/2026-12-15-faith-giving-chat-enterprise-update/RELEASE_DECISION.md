# Release decision — 15 December 2026

## Overall status

**PARTIALLY COMPLETED — BLOCKED**  
`productionApproved=false`.

## Faith Giving

| Area | Status | Evidence |
|---|---|---|
| Protected route capability gate | SOURCE VERIFIED | `TITECH_FAITH_GIVING_ENABLED` returns non-retryable `CAPABILITY_DISABLED` 503 when false/unset. |
| 503 root-cause path | SOURCE VERIFIED; deployment variable NOT VERIFIED | 334-byte observed body matches the gate's JSON serialization with standard UUID request/correlation IDs; deployed env value/full response body not available. |
| Public GET list/detail | SOURCE VERIFIED | Separate public router; published/public/date-active campaign allow-list. No proof of production data content. |
| Authentication and tenant mount | SOURCE VERIFIED | Protected router is mounted behind existing auth + tenant middleware. |
| Action permission ordering | SOURCE MODIFIED + NATIVE CONTRACT TESTED | Permission is checked before capability gate; 26 combined Faith Giving tests pass. |
| Campaign / pledge / expense persistence | IMPLEMENTED IN SOURCE; DATABASE E2E NOT VERIFIED | Existing transaction/service code retained; no Mongo replica-set runtime available. |
| Real donation payments / settlement / receipts / ledger / reconciliation | NOT IMPLEMENTED IN THIS MODULE / NOT VERIFIED | Pledges are not payments; public DTO declares `collectionStatus: NOT_ENABLED`. |

## TITechChat

| Gate | Status | Notes |
|---|---|---|
| 1. Canonical API routes | Source mounted | Actual authenticated API integration not run. |
| 2. Protected workspace | Source registered | Browser navigation not run. |
| 3. Dashboard/nav/platform discovery | Source gate PASS | Current source gate includes Dashboard quick access and platform registry-derived discovery. |
| 4. Auth/RBAC/tenant | Not verified E2E | Existing middleware source; no live authenticated two-tenant run. |
| 5. Socket authorization | Source present / runtime not verified | No real socket test. |
| 6. Mongo persistence/read state | Source present / runtime not verified | No replica-set transaction test. |
| 7. Redis distributed delivery | **BLOCKED** | Adapter absent in canonical socket service/dependency lock. |
| 8. Two-user browser E2E | **BLOCKED** | No executed Playwright artifacts. |

## Wider platform

| Area | Status |
|---|---|
| Official identity, tagline, contact source and nine-colour light/dark theme | Source/static gates PASS; external legal/identity authenticity not independently verified. |
| Refugee/host-community participation | Partner verification, safeguarding and inclusive onboarding source foundations exist; real institutional approvals and full journey not verified. |
| Insurer support | Existing insurer partner/licence workflow references exist; no proof of actual insurer appointment, regulator authority or live product distribution. |
| Institution SACCO onboarding and tenant provisioning | INCOMPLETE / NOT VERIFIED end to end. |
| Member/KYC/consent/governance lifecycle | PARTIAL; no full persisted browser E2E. |
| SACCO/VSLA/Chama/ROSCA/cooperative financial lifecycles | INCOMPLETE / NOT VERIFIED. |
| Canonical group financial-account mapping | BLOCKED / FAIL-CLOSED; preserve `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED`. |
| Contribution → provider → settlement → FinancialTransaction → balanced ledger → reconciliation | NOT VERIFIED end to end. |
| Persisted pilot lifecycle | INCOMPLETE. |
| PDM/Emyooga | Partial discovery/application foundations; no official programme connection or verified live disbursement. |
| Build/deployment/staging/production verification | BLOCKED / NOT VERIFIED by unsupported runtime, absent dependencies and unavailable deployment access. |

## Release gates

- **Gate A — Internal engineering readiness:** BLOCKED (unsupported runtime; no clean install/build; DB/Redis/browser end-to-end unverified).
- **Gate B — Controlled sandbox pilot readiness:** BLOCKED (multi-user Chat, financial sandbox/settlement evidence, institution/pilot operating controls and partner configuration not demonstrated).
- **Gate C — Production authorization:** NOT APPROVED (external institutional, legal/regulatory, provider, privacy and independent security gates not evidenced).

No Git commit, push, deployment, payment transaction, insurer authority or production approval is claimed.


## Operator handover

Use [`FAITH_GIVING_503_OPERATIONS_RUNBOOK.md`](FAITH_GIVING_503_OPERATIONS_RUNBOOK.md) to distinguish a deliberately disabled capability from a database outage. Keep the capability disabled until the feature-specific requirements are independently met.
