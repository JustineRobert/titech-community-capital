# Test results — 11 December 2026

The exact rerun output is preserved in `logs/final-verification.log`.

## Executed and passed

| Command | Actual result |
|---|---:|
| `npm run test:government-programmes` | 11 passed, 0 failed, 0 skipped |
| `npm run check:government-programmes` | 14/14 source-contract checks passed |
| `npm run test:navigation-groups` | 35 passed, 0 failed, 0 skipped |
| `npm run test:platform-home` | 9 passed, 0 failed, 0 skipped |
| `npm run test:organization` | 4 passed, 0 failed, 0 skipped |
| `npm run test:company-contacts` | 1 passed, 0 failed, 0 skipped |
| `npm run test:ussd` | 10 passed, 0 failed, 0 skipped |
| `node scripts/official-theme-audit.mjs` | PASS: 88 CSS files, 17 dashboard theme contracts, 9 official palette colours |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node scripts/official-company-contact-gate.mjs` | PASS |
| `node scripts/ussd-contract-gate.mjs` | PASS (provider/network verification and production approval remain false) |
| `node scripts/zero-byte-regression-gate.mjs` | PASS: 201 historical empty paths unchanged; 0 new unreviewed empty files |
| `node scripts/rbac-security-gate.mjs` | PASS |
| `node scripts/enterprise-gate.mjs --syntax` | PASS: 2,696 JavaScript/TypeScript-family files parsed |
| `node --check` for new programme backend modules | PASS |

Do not add overlapping test counts and call them a unique global total; these are separate existing and new suites.

## Blocked / not executed

| Check | Result | Evidence / reason |
|---|---|---|
| Supported runtime gate | BLOCKED, exit 1 | Node 22.16.0 / npm 10.9.2; required Node >=24.15.0 / npm >=11.0.0. |
| Frontend production build | BLOCKED, exit 127 | `vite: not found`; package dependencies are absent. This does not establish the Render root cause. |
| Clean `npm ci` | NOT RUN | Runtime below declared minimum. |
| Backend production build/start | NOT VERIFIED | Dependency installation and supported runtime unavailable. |
| MongoDB/Redis integration | NOT RUN | No transaction-capable MongoDB/Redis test services. |
| Browser E2E | NOT RUN | No installed frontend dependency tree/browser runner. |
| PDM/Emyooga database-to-browser journey | NOT RUN | No test database and browser environment. |
| Render deployment/live checks | NOT VERIFIED | No Render configuration/log access. |
| GitHub remote SHA/push | NOT VERIFIED | Uploaded source ZIP has no `.git` metadata. |

The source archive cannot establish Render's failed command. The reported Render exit 127 must be investigated from the actual service settings and first failing log line; do not conflate it with this local missing-Vite result.
