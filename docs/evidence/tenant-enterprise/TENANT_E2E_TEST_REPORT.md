# Tenant E2E and regression test report

**Date:** 2026-11-30  
**Result:** Source-contract and selected repository regression checks pass; real integration/browser E2E remains blocked.

## Executed tests

| Test/check | Result | Evidence / scope |
|---|---|---|
| `node --test scripts/tenant-finance-route-contract.test.mjs` | PASS — 6/6 | Source contracts for protected Finance hierarchy, authenticated Tenant routes, server tenant context, invitation safeguards, official theme, and route/nav metadata. |
| `node --test scripts/billing-dashboard-contract.test.mjs scripts/tests/navigation-routes-contract.test.mjs scripts/tests/navigation-registry-contract.test.mjs scripts/tests/platform-home-route-contract.test.mjs scripts/admin-dashboard-contract.test.mjs` | PASS — 25/25 | Existing dashboard, navigation, billing and route-contract regression suite. |
| `node scripts/billing-read-contract-gate.mjs` | PASS | Existing billing read-model and permission contract. |
| `node scripts/rbac-security-gate.mjs` | PASS | Repository RBAC static gate. |
| `node scripts/financial-static-gate.mjs` | PASS | Twelve canonical financial files checked. |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,647 JS/TS-family files parsed; warning reports Node 22 below repository runtime target. |
| `node scripts/verify-runtime-connectivity-state.mjs` | PASS | Six groups of configured runtime endpoint/access classifications; this is not a live MongoDB/Redis or browser test. |

## Added but not executed

`backend/tests/integration/auth.test.js` now checks that `/api/auth/me` returns the persisted tenant association. It was not executed because the archive lacks backend Jest dependencies and there is no configured integration database/replica set in this environment.

## Blocked or not run

| Test | Status | Reason |
|---|---|---|
| Frontend production build | BLOCKED | `vite: not found`; frontend dependencies are not installed. |
| Backend Jest/unit/integration suite | NOT RUN | Backend Jest dependencies are missing; supported Node/npm runtime is absent. |
| Playwright/browser E2E | NOT RUN | Playwright dependency/browser runtime and running app were not available. |
| MongoDB invitation transaction and concurrency | NOT RUN | No configured MongoDB replica-set test environment. |
| Redis tenant cache/session integration | NOT RUN | No live Redis test service configured. |
| Live `/tenant` and `/tenant/join` journey | NOT RUN | Frontend build/server and backend service were not running. |
| Independent penetration test | NOT RUN | Requires an independent security testing engagement. |

## Runtime prerequisites

Observed Node `v22.16.0`, npm `10.9.2`; repository requires Node `>=24.15.0` and npm `>=11.0.0`. Missing dependency artifacts include `frontend/node_modules/vite`, `backend/node_modules/jest`, and Playwright packages.

## Final interpretation

The route and source contracts are **IMPLEMENTED AND SOURCE-CONTRACT TESTED**. They are not E2E VERIFIED. No database-backed, provider-backed, or browser test is represented as passed.
