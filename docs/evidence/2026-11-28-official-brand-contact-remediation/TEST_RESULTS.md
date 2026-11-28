# Test and verification results — 28 November 2026

## Executed checks

| Command/check | Result | Notes |
|---|---|---|
| `npm run test:ci` | PARTIAL / exit 1 | 29 dependency-free TAP batches completed: 355 cases, 355 pass, 0 fail. The next backend Jest stage failed because `backend/node_modules/jest/bin/jest.js` was absent. No tests after that stage were run. |
| `node --test scripts/organization-profile-gate.test.mjs scripts/official-company-contact-gate.test.mjs` | PASS | 2 tests passed, 0 failed. |
| `node scripts/official-company-contact-gate.mjs` | PASS | 8/8 checks. |
| `node scripts/organization-profile-gate.mjs` | PASS | 14/14 checks. |
| `node scripts/official-theme-audit.mjs` | PASS | 9 palette colors and 83 non-brand CSS files using shared theme tokens; circular-logo asset reference verified. |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial files checked. Static result only. |
| `node scripts/rbac-security-gate.mjs` | PASS | Static RBAC/security contract. |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,631 executable JS/TS-family files parsed. Runtime warning remains. |
| `node scripts/titech-implementation-gate.mjs` | PASS | Existing canonical bootstrap/theme compatibility contract. |
| `node scripts/test-discovery-audit.mjs` | PASS / debt disclosed | 201 test files, 26 empty tests, 33 planned/non-executable specs. |
| `node scripts/runtime-import-audit.mjs` | WARN | 2,112 backend files scanned, 208 unresolved local import references; no item marked critical by this audit. |
| `node scripts/titech-enterprise-master-gate.mjs` | BLOCKED | `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; `productionApproved=false`; 23 blocking readiness rows. |
| `node scripts/production-approval-gate.mjs` | BLOCKED | Protected approval reference/expiry/approval evidence absent. |

## Commands blocked by missing local dependencies

- `npm run build:frontend`: `vite` executable not found.
- `npm run test:frontend:ci`: `vitest` executable not found.
- `npm run test:backend:ci`: backend Jest entrypoint missing.

## Infrastructure preflight

Observed runner: Node `v22.16.0`, npm `10.9.2`; required engine contract: Node `>=24.15.0`, npm `>=11.0.0`. No root/backend/frontend `node_modules`; MongoDB `127.0.0.1:27017` and Redis `127.0.0.1:6379` not listening. Frontend `.env` absent; backend `.env` not found. No browser E2E, provider sandbox, or database-backed end-to-end test was executed.

## Interpretation

These results prove source-level checks and selected dependency-free test cases only. They do not prove the complete platform builds, runs against MongoDB/Redis, passes Jest/Vitest/Playwright, settles a real or sandbox provider payment, executes a SACCO/VSLA/Chama/cooperative lifecycle, or is production-ready.
