# TITech platform — executed test and gate results

**Environment:** Node 22.16.0 / npm 10.9.2; no installed project dependencies; MongoDB, Redis, Docker and browser E2E services unavailable.

## Passing commands

| Command | Actual result |
|---|---|
| `npm run audit:organization` | PASS |
| `npm run audit:theme` | PASS — nine official colours, light/dark contract, 83 non-brand frontend CSS files |
| `npm run check:financial` | PASS — 12 canonical financial files |
| `npm run check:enterprise-contracts` | PASS — 11 control-plane contracts |
| `npm run check:commercial-core` | PASS |
| `npm run check:billing-read` | PASS — mounted GET-only billing routes, tenant context, RBAC and read-model contract |
| `npm run test:billing-read` | 10 passed, 0 failed |
| `npm run test:chat:readiness` | 2 passed, 0 failed; verifies the readiness gate remains fail-closed |
| `npm run check:rbac` | PASS |
| `npm run test:organization` | 4 passed, 0 failed |
| `npm run test:dashboard-brand` | 4 passed, 0 failed |
| `npm run test:admin-dashboard-contract` | 9 passed, 0 failed |
| `npm run test:critical-gates` | 4 passed, 0 failed |
| `npm run test:commercial:core` | 37 passed, 0 failed |
| `npm run test:financial:product-rules` | 5 passed, 0 failed |
| `npm run titech:implementation-gate` | PASS |
| `npm run validate:syntax` | PASS — 2,628 JavaScript/TypeScript-family files parsed; runtime warning retained |
| `npm run titech:critical-gates` | Contract PASS; release BLOCKED on eight P0/P1 gates |
| `node --test scripts/tests/navigation-routes-contract.test.mjs` | 5 passed, 0 failed after the route-contract correction |

## Root CI preflight

The updated `npm run test:ci` executed 28 dependency-free Node-native test batches comprising **353 test cases, 353 passed, 0 failed, 0 skipped**. It then advanced to the backend Jest stage and exited because `backend/node_modules/jest/bin/jest.js` is absent. This is a passing dependency-free preflight, **not** a passing complete backend/frontend CI run.

The initial preflight had exposed an outdated navigation-contract expectation for `/platform/billing`. The contract test was updated to include `/platform/billing`, `/settings/billing`, and `/finance/billing-operations`, and to verify their role-specific `BillingRoleRoute` wrappers. The focused updated test passes 5/5.

## Blocked, failed or warning results

| Command / check | Actual result | Explanation |
|---|---|---|
| `npm run check:runtime` | BLOCKED / exit 1 | Node/npm below declared engines. |
| `npm run production:approval-gate` | BLOCKED / exit 1 | Required protected production approval evidence/authorization is absent. |
| `npm run build:frontend` | BLOCKED / exit 127 | Vite is not installed. |
| `npm run test:backend:ci` | BLOCKED / exit 1 | Jest is not installed. |
| `npm run test:frontend:ci` | BLOCKED / exit 127 | Vitest is not installed. |
| `npm run chat:production-gate` | BLOCKED / exit 1 | Eight canonical integration/E2E requirements remain blocked. |
| `npm run audit:modules` | FAIL / exit 2 | 2,111 backend files scanned; 45 mixed-module files; 207 unresolved relative `require()` references; 345 CJS-to-ESM boundaries. Do not bulk-rewrite without dependency/reachability analysis. |
| `npm run check:runtime-imports` | PASS for canonical financial surface with warning | 2,112 backend files scanned; 208 missing local imports overall; zero on the canonical financial surface; zero mixed-module violations on that surface. |

## Release gates

- `npm run enterprise:master-gate` completed and generated a machine-readable report with status `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`, three warnings and 23 unresolved blocking readiness rows (38 total rows; 24 marked blocking, of which 23 remain unresolved).
- `npm run release:gate` returned structural `PASS` with warnings for the observed runtime mismatch and 208 repository-wide legacy/runtime missing imports. This structural gate is not a production approval.
- `productionApproved` remains `false`.

## Not executed / no evidence claimed

No full application startup, Vite production build, backend Jest suite, frontend Vitest suite, live REST API tests, MongoDB transactions/index migrations, Redis queue/socket integration, multi-user Playwright, visual screenshot review, real provider sandbox/live payment, settlement, ledger replay, tenant-attack test against a running service, load/chaos test, backup restore, rollback rehearsal, penetration test or deployment was run.
