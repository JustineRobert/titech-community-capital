# Test and gate evidence — 9 December 2026

All commands below were executed against the uploaded archive at the repository root. Full raw stdout/stderr is saved in `logs/`.

## Passing targeted suites and gates

| Command | Result |
|---|---:|
| `npm run audit:theme` | PASS — 24 checks; 87 CSS files; 17 dashboard contracts |
| `npm run audit:organization` | PASS — 14 organization identity/profile checks |
| `npm run audit:contacts` | PASS — official identity/contact/tagline gate |
| `npm run test:organization` | 4/4 pass |
| `npm run test:company-contacts` | 1/1 pass |
| `npm run test:dashboard-brand` | 5/5 pass |
| `npm run test:admin-dashboard-contract` | 9/9 pass |
| `npm run test:pilot-readiness` | 5/5 pass |
| `npm run test:zero-byte` | 4/4 pass |
| `npm run check:zero-byte` | PASS — 201 baseline entries reconciled; 0 new/unreviewed or changed/missing entries; 189 owner/Git-history review, 10 successor-confirmed, 1 generated-build-evidence pending, 1 intentional marker |
| `npm run test:inclusive-onboarding` | 33/33 pass |
| `npm run test:financial:product-rules` | 5/5 pass |
| `npm run test:e2e:golden-money-path` | 7/7 contract tests pass; proof script PASS |
| `npm run test:bankconnect` | 19/19 pass |
| `npm run validate:syntax` | PASS — 2,677 executable JS/TS-family files parsed |
| `npm run check:financial` | PASS — 12 canonical files checked |
| `npm run rbac:gate` | PASS |
| `npm run titech:implementation-gate` | PASS |
| `npm run titech:hosting-gate` | PASS |
| `npm run release:gate` | Exit 0 in audit mode; warnings remain for runtime mismatch and 208 legacy/import findings |

Focused suites overlap with the root CI preflight. These figures must not be added together and represented as unique coverage.

## Root CI chain

`npm run test:ci` exited **1**. Before the dependency-backed backend stage, the dependency-free preflight completed **485 passing test executions across 35 batches, 0 failures and 0 skips**. The chain then attempted backend Jest and stopped because `backend/node_modules/jest/bin/jest.js` is absent. The 485 executions are batch/test executions, not a guaranteed count of unique tests.

## Blocked or failed environment-dependent checks

| Command/check | Result | Observed reason |
|---|---|---|
| `npm run check:runtime` | BLOCKED | Node `22.16.0` < `24.15.0`; npm `10.9.2` < `11.0.0` |
| `npm run build` | BLOCKED (exit 127) | `vite: not found` |
| `npm run lint` | BLOCKED (exit 127) | `eslint: not found` |
| backend Jest CI | BLOCKED | Jest package not installed |
| frontend Vitest CI | NOT RUN | Dependencies not installed; root chain stops at backend Jest |
| Browser E2E | NOT RUN | Browser test dependencies/runtime unavailable |
| MongoDB replica-set integration | NOT RUN | No test database/service provisioned |
| Redis integration/recovery | NOT RUN | No Redis service provisioned |
| Provider sandbox/live settlement | NOT RUN | No authorized provider credentials/environment or live evidence |
| Vercel deployment verification | NOT RUN | No authenticated deployment evidence in this task |

## Release gates

- `npm run enterprise:master-gate`: source command completed; machine report `reports/titech-enterprise-master-gate.json` still says `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`, 23 blocking rows, `productionApproved=false`.
- `npm run production:approval-gate`: BLOCKED; protected approval evidence values `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT` are absent.
- `npm run release:gate`: audit-mode exit 0 is not production approval. It warns that the runtime does not match the pin and 208 repository-wide missing local-import findings remain.
