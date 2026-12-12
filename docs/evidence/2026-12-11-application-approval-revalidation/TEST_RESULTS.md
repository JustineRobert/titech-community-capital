# Test and verification results — 11 December 2026

## Focused tests executed after the code change

| Command | Result | Classification |
|---|---:|---|
| `npm run test:government-programmes` | 13 passed, 0 failed, 0 skipped | Unit tests |
| `npm run check:government-programmes` | 17/17 passed | Source-contract gate |
| `node --check` on changed policy, service, test and gate files | 4/4 passed | Syntax checks |
| `npm run test:render-deploy-contract` | 6 passed, 0 failed, 0 skipped | Deployment contract unit tests |
| `npm run test:navigation-groups` | 35 passed, 0 failed, 0 skipped | Navigation/group regression tests |
| `node scripts/official-theme-audit.mjs` | PASS; 88 CSS files, 17 dashboard contracts, nine palette colours | Static theme audit |
| `node scripts/organization-profile-gate.mjs` | PASS | Identity/source contract |
| `node scripts/official-company-contact-gate.mjs` | PASS | Contact/tagline/source contract |
| `node scripts/titech-hosting-gate.mjs` | PASS | Hosting static gate |
| `node scripts/rbac-security-gate.mjs` | PASS | RBAC static gate |
| `node scripts/enterprise-gate.mjs --syntax` | PASS; 2,696 JS/TS-family files parsed | Repository syntax gate |
| `node scripts/zero-byte-regression-gate.mjs` | PASS; 201 baseline zero-byte files unchanged; no new empty files | Zero-byte regression gate |

## Full root CI chain

`npm run test:ci` executed **512 TAP tests across 39 pre-backend-Jest suite blocks: 512 passed, 0 failed, 0 skipped**. The chain then stopped at `npm run test:backend:ci` because `backend/node_modules/jest/bin/jest.js` was absent. This is a partial CI preflight, not a complete green CI run. Frontend CI, human-review suite and later chained steps did not run after the failure.

## Build and runtime

| Command | Result | Exact reason |
|---|---|---|
| `node --version && npm --version` | v22.16.0 / 10.9.2 | Below repository contract |
| `npm run check:runtime` | BLOCKED | Requires Node >=24.15.0 and npm >=11.0.0 |
| `npm run build` | BLOCKED | Backend syntax phase passed; bootstrap ESM import then failed because dependency `pino` is not installed |
| Clean `npm ci` | NOT RUN | Unsupported local runtime; the repository safe installer correctly fails closed |
| Backend Jest | NOT RUN | Jest executable absent |
| Frontend Vite build | NOT REACHED in root build | Backend build failed before frontend build |

## Not executed / external evidence still required

- MongoDB replica-set-backed integration and rollback tests for the new approval revalidation.
- Redis integration/recovery.
- Actual authenticated HTTP journey and two-tenant adversarial API tests.
- Browser-based PDM/Emyooga and SACCO onboarding E2E.
- Responsive screenshots across 320/375/768/1024/1440 px and both themes.
- Provider sandbox, settlement evidence, canonical ledger posting and reconciliation E2E.
- Render dashboard configuration, deploy logs, live `/api/v1/health` and `/api/v1/ready`.
- Current remote `main` SHA and CI job logs through an authenticated Git checkout.
- Security penetration assessment, backup/restore and external legal/regulatory/partner approvals.

All blocked or unexecuted checks remain **BLOCKED**, **NOT RUN** or **NOT VERIFIED**. They are not counted as passes.
