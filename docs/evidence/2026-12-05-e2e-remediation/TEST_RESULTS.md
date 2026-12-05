# Verification results — 5 December 2026

| Command | Result | What it proves | What it does not prove |
|---|---|---|---|
| `npm run test:ci` native portion | 405/405 passed, 0 failed, 0 skipped across 33 groups; chain then STOPPED | Dependency-free Node-native test groups completed | Full CI; backend Jest and frontend Vitest did not run |
| `node --test tests/pensionconnect/threeWayReconciliationEngine.test.mjs` | PASS 17/17 | Pure deterministic three-source comparison against synthetic fixtures | Persistence, API, consent authority integration, partner data or operational reconciliation |
| `node --test tests/goldenMoneyPath/goldenMoneyPathService.contract.test.cjs` | PASS 7/7 | Nine payment-domain CJS/ESM boundaries load, including public index/provider/event/settlement; strict configuration fails closed without required dependencies | Real payment, provider, database, settlement or ledger posting |
| `node --test backend/tests/unit/groups/group-membership-requests-contract.test.mjs` | PASS 5/5 | Existing group request and aggregate audit source contract remains intact with transaction session | Replica-set transaction rollback/concurrency |
| `node scripts/titech-rbac-gate.mjs` | PASS 11/11 + 3 guardrails | Canonical source contracts and transactional mutation boundaries are present | Replica-set rollback, API authorization and concurrency behavior |
| `node scripts/test-discovery-audit.mjs` | PASS | 207 test files discovered; intentional ESM `createRequire(import.meta.url)` is not misclassified | Empty tests are not covered; 26 empty test files and 33 planned test specs remain |
| `node scripts/golden-money-path-proof.mjs` | PASS | Existing deterministic reference harness | MTN/Airtel/bank, MongoDB, Redis or production integration |
| `node scripts/official-theme-audit.mjs` | PASS | Official palette/theme token contract and source CSS usage audit | Browser rendering across every dashboard and device |
| `node scripts/organization-profile-gate.mjs` | PASS | Official product/entity identity, ERN, contacts, postal correspondence and brand configuration are wired | Independent corporate registry validation |
| `node scripts/official-company-contact-gate.mjs` | PASS | Official contact source, shared runtime usage and active tagline contract | Independent ownership of the supplied contacts |
| `node scripts/verify-runtime-contract.mjs` | PASS contract | Source declarations match runtime policy | Current installed runtime satisfies policy |
| `node scripts/runtime-import-audit.mjs` | PASS on canonical finance surface; 208 repository warnings | Import graph inventory and canonical finance subset assessment | Every optional/legacy module runtime import succeeds |
| `node scripts/titech-implementation-gate.mjs` | PASS | Existing implementation contracts | Full app startup or workflow operation |
| `node scripts/enterprise-gate.mjs --syntax` | PASS, 2,668 JS/TS-family files | Syntax parser found no syntax blockers in the scanned source | Type correctness, dependencies or runtime imports |
| `node scripts/titech-enterprise-master-gate.mjs` | BLOCKED / evidence report | Canonical readiness state regenerated: 38 rows, 24 blocking, 23 unresolved | Production approval |
| `node scripts/production-approval-gate.mjs` | BLOCKED | Protected approval evidence is absent | Any production approval |

## Runtime blockers

- Observed Node `v22.16.0`, npm `10.9.2`; declared minimum is Node `24.15.0`, npm `11.0.0`.
- Root/frontend/backend `node_modules` absent.
- `npm run test:ci` stops after the native preflight because `backend/node_modules/jest/bin/jest.js` is absent. Frontend test execution is not reached.
- Runtime preflight reports MongoDB `127.0.0.1:27017` and Redis `127.0.0.1:6379` not listening.
- Vercel CLI/account access and browser automation session unavailable.

## Interpretation

Skipped, blocked or unavailable checks are not PASS. Native tests, source gates and synthetic fixtures do not prove production readiness.

Combined focused new/regression suites: **29/29 PASS** (17 PensionConnect + 7 Golden Money Path + 5 group-membership regression tests).
