# Tenant / Finance remediation command log

**Execution date:** 2026-11-30  
**Working tree:** unpacked supplied ZIP at `/mnt/data/titech-work/titech-community-capital-main`  
**Git metadata:** absent from archive; no branch, commit or remote could be verified.

## Passing commands

| Command | Result |
|---|---|
| `node --test scripts/tenant-finance-route-contract.test.mjs` | PASS — 6 tests, 0 failures. |
| `node --test scripts/billing-dashboard-contract.test.mjs scripts/tests/navigation-routes-contract.test.mjs scripts/tests/navigation-registry-contract.test.mjs scripts/tests/platform-home-route-contract.test.mjs scripts/admin-dashboard-contract.test.mjs` | PASS — 25 tests, 0 failures. |
| `node scripts/billing-read-contract-gate.mjs` | PASS. |
| `node scripts/official-theme-audit.mjs` | PASS — nine-colour palette, light/dark contract; 87 CSS files scanned. |
| `node scripts/organization-profile-gate.mjs` | PASS — official product/org metadata, owner-supplied contacts and production approval false. |
| `node scripts/official-company-contact-gate.mjs` | PASS — 8 checks; 377 frontend source/config files scanned. |
| `node scripts/financial-static-gate.mjs` | PASS — 12 canonical financial files checked. |
| `node scripts/rbac-security-gate.mjs` | PASS. |
| `node scripts/titech-implementation-gate.mjs` | PASS. |
| `node scripts/enterprise-gate.mjs --syntax` | PASS — 2,647 JS/TS-family files parsed; Node version warning. |
| `node scripts/titech-hosting-gate.mjs` | PASS — hosting, environment-template and edge-security artifact contracts. |
| `node scripts/verify-runtime-connectivity-state.mjs` | PASS — six groups of runtime endpoint/access classifications; not a live DB/browser test. |
| `node scripts/titech-critical-gates.mjs` | Contract PASS; release BLOCKED; eight open gates; `productionApproved=false`. |
| `node scripts/titech-enterprise-master-gate.mjs` | `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; 23 unresolved blocking readiness rows; `productionApproved=false`. |

## Blocked, timed out or not executed

| Command / activity | Result |
|---|---|
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED — Node v22.16.0 and npm 10.9.2 below required Node >=24.15.0 / npm >=11.0.0. |
| `npm run build:frontend` | BLOCKED — `vite: not found`; dependencies absent. |
| `node scripts/production-approval-gate.mjs` | BLOCKED — protected approval evidence variables are absent. |
| `node scripts/security-audit.mjs` | TIMED OUT during dependency audit; no complete vulnerability summary is claimed. |
| Backend Jest unit/integration suites | NOT RUN — backend Jest dependencies are absent. |
| Playwright/browser E2E | NOT RUN — Playwright/browser runtime unavailable. |
| Live MongoDB replica-set / Redis tests | NOT RUN — test services unavailable. |
| Provider sandbox, settlement, reconciliation, backup/restore and rollback exercises | NOT RUN — external/runtime evidence unavailable. |

## Environment observations

- `node --version`: `v22.16.0`
- `npm --version`: `10.9.2`
- Missing artifacts observed: `frontend/node_modules/vite/package.json`, `backend/node_modules/jest/package.json`, and Playwright package files.

No output from a blocked or timed-out command is represented as a passing test.
