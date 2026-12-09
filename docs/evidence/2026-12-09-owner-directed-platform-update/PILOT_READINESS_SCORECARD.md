# Pilot readiness scorecard — 9 December 2026

| Gate | Status | Evidence / remaining condition |
|---|---|---|
| Product and legal-entity identity | PASS (source profile) | Official identity values are present; certificate authenticity/current registry status not independently verified. |
| Official brand and theme | PASS (static audit) | Nine-color manifest, light/dark runtime, 87 CSS files, 17 dashboard contracts. |
| Supported runtime | BLOCKED | Need Node >=24.15.0 and npm >=11; observed Node 22.16.0/npm 10.9.2. |
| Clean dependency install | NOT VERIFIED | No dependencies installed; rerun clean install under supported runtime. |
| Frontend production build | BLOCKED | Vite absent. |
| Backend CI | BLOCKED | Jest absent. |
| Frontend CI | NOT VERIFIED | Vitest not installed; root chain stopped earlier. |
| Institution/SACCO onboarding | PARTIAL / NOT READY | Legacy registration page and route not mounted; canonical tenant/RBAC/consent/account mapping E2E absent. |
| Inclusive participant onboarding | PARTIAL | 33 unit tests pass; no partner/legal authorization implied. |
| Group/member isolation | PARTIAL | Source tests/gates exist; no real MongoDB two-tenant browser proof. |
| Golden Money Path | PARTIAL | Seven contract tests and source proof pass; no provider settlement/replica-set E2E. |
| BankConnect | PARTIAL | 19 tests pass; workspace remains read-only; no live bank API or populated partner proof. |
| Reconciliation | NOT VERIFIED | Complete matching/sign-off against a populated authorized dataset not run. |
| Commercial billing | PARTIAL | Read-oriented surfaces; full verified collection and commercial ledger journey not proven. |
| Dashboard visual QA | NOT VERIFIED | Static theme audit passes; browser screenshots/accessibility walkthrough unavailable. |
| Security assessment | NOT VERIFIED | Independent penetration test outstanding. |
| Backup and restore | NOT VERIFIED | Real restore and financial validation outstanding. |
| Pilot partner acceptance | NOT VERIFIED | No signed acceptance or measured live pilot evidence. |
| External legal/regulatory approvals | NOT VERIFIED | Qualified Uganda legal/privacy and partner review outstanding. |
| Production approval | BLOCKED | Protected approval evidence missing; `productionApproved=false`. |

**Overall decision: NOT READY.** The existing status `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN` is a source-gate classification, not permission to conduct a production pilot or regulated financial activity.
