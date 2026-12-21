# Verification results — 20 December 2026

## Root CI chain

`npm run test:ci` executed **554 tests across 41 Node TAP blocks, 554 PASS / 0 FAIL**, then stopped when the backend Jest stage attempted to load missing `backend/node_modules/jest/bin/jest.js`. Frontend CI and the rest of the pipeline after backend CI did not run. This is a partial root-chain pass, not a full CI pass.

## Passed

| Command | Result |
|---|---|
| `npm run test:operating-journey` | 5/5 PASS |
| `npm run test:platform-home` | 13/13 PASS |
| `npm run test:payroll-workflow` | 5/5 PASS |
| `npm run test:mindcare` | 10/10 PASS |
| `npm run test:ubuntu-float` | 13/13 PASS |
| `npm run test:i18n:native` | 28/28 PASS |
| `npm run test:organization` | 4/4 PASS |
| `npm run test:company-contacts` | 1/1 PASS |
| `npm run check:financial` | PASS; 12 canonical files checked |
| `npm run rbac:gate` | PASS |
| `npm run audit:theme` | PASS; 97 non-brand CSS, 17 dashboard roots, 35 explicit dark stylesheet selectors |
| `npm run audit:organization` | PASS |
| `npm run audit:contacts` | PASS; 391 frontend source/config files |
| `npm run i18n:check` | 41 checks PASS; 790/790 keys in each locale, `productionEligible=false` |
| `npm run validate:syntax` | PASS; 2,720 JS/TS-family files parsed |

## Blocked or not executed

- `npm run check:runtime`: BLOCKED — available Node 22.16.0/npm 10.9.2 below the repo minimum Node 24.15.0/npm 11.
- `npm run build`: FAILED in backend ESM bootstrap import because package `pino` is not installed in the supplied environment. Full frontend Vite production build not established (Vite dependency is absent from this archive environment).
- Database-backed MongoDB replica-set transaction tests, Redis production/distribution tests, authenticated API and browser Playwright E2E: not executed.
- Provider sandbox/UAT, callbacks, actual settlement, bank statements, real payroll, contribution posting and reconciliation: not executed.
- Live Vercel/Render SHA and health/readiness verification: not executed.
- Multilingual human review and Arabic RTL visual review: not approved.

Passed source-contract tests are not substituted for the blocked runtime, integration, browser or external evidence.
