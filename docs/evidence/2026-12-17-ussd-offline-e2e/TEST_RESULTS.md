# Test results — 17 December 2026

## Environment

Node `v22.16.0`; npm `10.9.2`; repository requires Node `>=24.15.0`, npm `>=11.0.0`. No installed dependency tree, database, Redis or browser service was used for these focused native tests.

## Executed commands

| Command | Result | Passed | Failed | Skipped | Classification |
|---|---:|---:|---:|---:|---|
| `node --test backend/modules/ussd/tests/ussd-contract.test.mjs` | PASS | 10 | 0 | 0 | Unit / provider-neutral contract |
| `node --test scripts/tests/offline-outbox-owner.test.mjs` | PASS after change | 10 | 0 | 0 | Unit; browser outbox functions called in Node with Web Crypto |
| `node --test backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs` | PASS after change | 7 | 0 | 0 | Backend service/source contract |
| Combined exact command across the three test files | PASS | 27 | 0 | 0 | Native Node TAP |
| `npm run test:ci` | BLOCKED after earlier stages | 535 | 0 | 0 | 535 native TAP tests passed before backend Jest could start; overall command exit 1 |
| `node scripts/official-theme-audit.mjs` | PASS | 25 checks | 0 | 0 | Source/theme contract |
| `node scripts/organization-profile-gate.mjs` | PASS | 14 checks | 0 | 0 | Source/profile contract |
| `node scripts/official-company-contact-gate.mjs` | PASS | 9 checks | 0 | 0 | Source/contact contract |
| `node scripts/verify-titech-legal-branding.mjs` | PASS | 12 checks | 0 | 0 | Source/legal-brand contract |
| `node scripts/titech-brand-gate.mjs` | PASS with warning | 9 checks | 0 | 0 | Inventory warning: 1,496 non-official colour literals require component-level review |
| `node scripts/titech-brand-gate.mjs` | PASS with warning | 9 pass + 1 warning | 0 | 0 | Brand/source audit |

The brand gate warns about 1,496 non-official hex literals across frontend source. These are not official palette hexes and require component-level semantic review; they were not blindly replaced. The official theme audit separately verifies no hard-coded official palette values in 96 scanned CSS files and confirms 17/17 dashboard theme contracts.

## Build, full CI and release-gate attempts

| Command | Exit | Actual result |
|---|---:|---|
| `node scripts/titech-supported-runtime-gate.mjs` | 1 | BLOCKED: Node 22.16.0 / npm 10.9.2 below declared Node >=24.15.0 / npm >=11.0.0 |
| `npm run build` | 1 | Backend bootstrap ESM load failed because package `pino` is not installed |
| `npm run build:frontend` | 127 | Frontend Vite build could not start: `vite: not found` |
| `npm run test:ci` | 1 | 535 native TAP tests passed (0 failed, 0 skipped); pipeline stopped at missing `backend/node_modules/jest/bin/jest.js`. Backend Jest, frontend CI, Chat readiness and human-translation review stages were not reached. This is not a full CI pass. |
| `node scripts/production-approval-gate.mjs` | 1 | BLOCKED: protected evidence `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT` absent |
| `node scripts/titech-critical-gates.mjs` | 0 | Contract script ran, but release status is **BLOCKED**; critical open gates are listed in the command log |
| `node scripts/ussd-contract-gate.mjs` | 0 | Provider-neutral USSD contract only; provider/network verification remains false |

Raw redacted command output and exit-code files are in `command-logs/`. The five changed/new JavaScript and MJS files also pass individual `node --check` syntax checks.

## Not executed / blocked

- Clean dependency installation under the supported Node/npm runtime; package installation was not attempted on the unsupported host.
- Backend Jest and frontend Vitest full suites; Jest/Vite dependencies are absent.
- MongoDB replica-set transactions, Redis sessions, offline sync dependency composition, durable idempotency, rollback and concurrency: not run.
- IndexedDB browser migration/reload/service-worker offline E2E: not run.
- Playwright two-user/two-tenant, device revocation, cross-channel replay and accessibility visual tests: not run.
- MTN/Airtel/aggregator USSD UAT: not run; no credentials, shortcode, SIMs or provider authorization supplied.
- Production smoke, Vercel/Render deployment SHA and live readiness: not verified.

A passing native test is not reported as database integration, browser E2E, provider UAT, deployment or production approval. The full `npm run test:ci` pipeline did not pass: it stopped before the backend Jest stage because the dependency tree was not installed.
