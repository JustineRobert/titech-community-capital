# Release decision — 4 December 2026

## Decision

**NOT READY — do not enable production money movement, live refugee/host-community partner operations, live insurance premiums/payouts or a production pension/bank connection from this archive.**

`productionApproved=false` must remain unchanged.

## Accepted changes in this increment

1. Refugee-serving organisation registration now validates tenant-scoped private evidence, saves the partner profile and writes its audit record inside one MongoDB transaction.
2. Refugee-serving organisation reviewer decisions now save the status/history and append-only audit event inside the same MongoDB transaction.
3. New native source-contract tests assert transaction/session propagation and tenant-scoped evidence lookup.
4. A Zamara Uganda discovery record distinguishes the public Uganda service description from the login portal and a separate Kenya ZPAS product page. No undocumented API, system deployment, sandbox or partner authorization is assumed.
5. The official nine-colour theme, circular logo, light/dark system, product/legal identity, shared contact source and financial architecture remain unchanged.

## Verification executed in this workspace

- Refugee partner transaction-contract tests: 2/2 PASS.
- Fresh inclusive-onboarding suite after the change: **29/29 PASS**, including both new transaction-contract tests.
- Root `npm run test:ci` native preflight: **404 passed / 0 failed across 33 groups** before the chain stopped at the missing backend Jest executable; this is not a full CI pass.
- Official theme audit: PASS; 87 non-brand frontend CSS files scanned, no hard-coded official palette values.
- Organization profile gate: PASS (14 checks).
- Official company contact gate: PASS (8 checks, 377 frontend files scanned).
- RBAC security gate: PASS.
- Canonical financial static gate: PASS (12 files).
- Supported runtime gate: BLOCKED, Node 22.16.0/npm 10.9.2 versus required Node >=24.15.0/npm >=11.

## Release blockers

| Gate | State | Evidence still required |
|---|---|---|
| Supported runtime/install | OPEN | Clean deterministic install under Node 24.15+ and npm 11+ |
| Backend/frontend build and bootstrap | OPEN | Dependency-backed builds and actual startup/health/readiness with MongoDB and Redis |
| MongoDB transactions | OPEN | Replica-set-backed partner, insurer, auth and financial integration tests |
| Authentication/tenant/RBAC | OPEN | Live multi-tenant API/browser attack suite, refresh/replay and maker-checker tests |
| Ledger/settlement/reconciliation | OPEN | Canonical ledger replay, verified settlement, `UNKNOWN` timeout recovery, reversals and close evidence |
| Refugee-serving partner | OPEN | Independently verified partner, written authorization, safeguarding, DPA/data sharing, complaints and operating procedures |
| Insurance | OPEN | Current licence verification, intermediary scope, insurer agreement, integration tests and authorized product decisions |
| PensionConnect/Zamara | OPEN | Partner-approved technical contract, Uganda-specific system/interface confirmation, sandbox, data-sharing terms and UAT |
| Group pilot | OPEN | Institution due diligence/tenant provisioning, persisted pilot lifecycle and distinct group-operating rules |
| Security / recovery | OPEN | Independent assessment, malware scanner, encrypted backup/restore and measured RTO/RPO |
| UX / accessibility | OPEN | Browser screenshots, visual regression, keyboard/screen-reader, mobile/low-bandwidth and Arabic RTL validation |
| Production approval | OPEN | Protected approval reference, expiry and independent authorization evidence |

## Provenance

The input was an uploaded ZIP archive without `.git` metadata. This delivery cannot prove branch, commit SHA, remote `main` synchronization, GitHub push, Vercel deployment or deployed runtime identity. No such claim is made.
