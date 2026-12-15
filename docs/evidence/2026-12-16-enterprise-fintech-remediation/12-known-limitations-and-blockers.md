# 12 — Known limitations and blockers

| Severity | Owner category | Blocker | Remediation / evidence required |
|---|---|---|---|
| P0 | Build / release engineering | Host Node `22.16.0` and npm `10.9.2` are below repository minimum; dependencies absent | Run on Node >=24.15.0/npm >=11; deterministic install; rerun full backend/frontend build and tests |
| P0 | Platform infrastructure | MongoDB and Redis unavailable | Start supported test replica set and Redis; run database, transaction and adapter integration tests |
| P0 | Chat / SRE | No Redis Socket.IO adapter verified | Implement using the existing Socket.IO instance and supported Redis client; multi-process integration test |
| P0 | QA / Chat | No real two-user authenticated browser E2E | Playwright separate user/tenant contexts; prove persistence, real-time delivery, unread state, reconnect and denial cases |
| P0 | Airtel / Partnerships | Uganda developer-account application, exact product docs and authorized UAT credentials unavailable | Merchant/company onboarding; select Uganda OpCo products; obtain official endpoint/contract docs, UAT credentials, callbacks and certification |
| P0 | Finance / Compliance | No Airtel transaction or settlement evidence | Complete UAT collections/disbursements (where approved), provider outcome verification, canonical ledger, statements and reconciliation; independent finance sign-off |
| P0 | Institution onboarding | Complete institution due diligence and controlled tenant provisioning not implemented/verified | Complete and test lifecycle against canonical institution and tenant model with real reviewer approvals |
| P0 | Financial domain | Distinct SACCO/VSLA/Chama/ROSCA financial rule sets and golden money path incomplete/unverified | Map actual group rules, accounts and authorized financial operations; database-backed invariants and reconciliation E2E |
| P1 | Pilot operations | Persisted pilot lifecycle and readiness scorecard not complete | Implement approval-scoped pilot state and operational metrics using actual persisted data |
| P1 | Frontend QA | No full Vite build, screenshots, visual regression or WCAG browser audit | Build on supported runtime and conduct desktop/tablet/mobile light/dark browser verification |
| P1 | Auth / QA | Existing single-flight/Web Locks/BroadcastChannel source behavior not runtime-tested | Run expiry, concurrent requests, multiple tabs, revocation and logout browser/API integration tests |
| P1 | Reports / data | Tenant report routes and service not exercised against real tenant fixture data | Run permitted-role and wrong-tenant tests, validate metric definitions, unavailable-vs-zero handling, pagination and exports |
| P1 | Repository owner / Git operations | Source ZIP excludes Git metadata; remote lookup unavailable | Apply/review changes in a clone with `.git`; record start/end SHA; inspect diff; run CI; push only after owner approval |
| P1 | Deployment / SRE | No Render/Vercel deployment or deployed SHA evidence | Deploy a verified commit to protected staging; validate env, health, callbacks, rollback and exact deployed SHA |
| P1 | Security / Privacy | Independent penetration test and regulatory review not performed | Complete threat review, access-control tests, data-protection review and external sign-off |
| P2 | Legacy source maintenance | A broader import-graph scan reports 208 missing local imports across the archive outside the narrower active Chat graph | Triage by mounted route/owner and runtime reachability; remediate or document with tests rather than deleting files blindly |

## Airtel-specific external dependency

The public Airtel developer portal indicates that developers register an account/application, select products by country/OpCo, then progress through onboarding/integration and go-live. The Uganda-specific authenticated application documentation, merchant credentials, contract conditions, callback security rules and UAT approval were not available in the supplied archive or environment. No Airtel endpoint, payload, signature algorithm or settlement behavior was guessed.

## Feature-state decisions

- TITechChat release gate remains disabled; group messaging and private attachments remain disabled.
- Airtel collections, disbursements and refunds remain disabled pending exact Uganda product documentation, credentials, approval and end-to-end evidence.
- No new regulated lending, deposit-taking, payment-service, insurance distribution or custody authority is inferred from code.
- `productionApproved=false`.
