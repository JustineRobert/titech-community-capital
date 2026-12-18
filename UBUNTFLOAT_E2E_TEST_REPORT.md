# Test and verification results — 18 December 2026

## Passed focused checks

| Command / gate | Result |
|---|---:|
| `npm run test:ubuntu-float` | 13/13 PASS |
| `node --test backend/modules/ubuntu-float/tests/*.test.js backend/tests/unit/ubuntu-float/*.test.mjs` | 25/25 PASS |
| UbuntuFloat focused rule/permission/security-contract tests | 12/12 PASS (subset of the above; do not add as new unique tests) |
| `npm run test:edufinance` | 17/17 PASS |
| `node --test frontend/src/pages/edufinance/__tests__/*.test.mjs` | 9/9 PASS |
| `npm run test:inclusive-onboarding` | 34/34 PASS |
| `node --test backend/tests/unit/payroll/*.mjs` | 14/14 PASS (Node-native `.mjs` subset only; not complete Jest suite) |
| `npm run test:i18n:native` | 27/27 PASS |
| `node scripts/official-theme-audit.mjs` | PASS; 25 theme checks |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node scripts/official-company-contact-gate.mjs` | PASS; 381 frontend source/config files scanned |
| `node scripts/financial-static-gate.mjs` | PASS; 12 canonical files |
| `node scripts/rbac-security-gate.mjs` | PASS |
| `node scripts/enterprise-contract-contracts.mjs` | PASS; 11 contracts |
| `node scripts/titech-hosting-gate.mjs` | PASS |
| `node scripts/enterprise-gate.mjs --syntax` | PASS; 2,714 JS/TS-family files parsed |
| `node scripts/verify-runtime-contract.mjs` | PASS as a static runtime-contract check only; the executing Node version is unsupported |

## Blocked or failing checks

| Check | Result | Reason |
|---|---|---|
| Backend build / `npm run build:backend` | BLOCKED | Import validation fails because package `pino` is missing. |
| Frontend build / `npm run build:frontend` | BLOCKED | `vite: not found`. |
| Backend Jest target | BLOCKED | `backend/node_modules/jest/bin/jest.js` absent. |
| Frontend Vitest | BLOCKED | `vitest: not found`. |
| `npm run i18n:check` | FAIL (existing gaps) | Reports six missing `common.chat.*` keys used by TITechChat: `status.accessDeniedHeading`, `disabledHeading`, `accessDeniedBody`, `disabledBody`, `note`, `retry`. The new EduFinance translation key coverage is present. The report shows 659 keys in each of en/sw/fr/ar; non-English translations remain `PENDING_HUMAN_REVIEW`. |
| Production approval gate | BLOCKED (expected) | Missing protected evidence: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT`. |
| MongoDB replica-set integration / Redis integration | NOT RUN | No provisioned test services and no credentials. |
| Playwright/browser full E2E | NOT RUN | Required runtime/dependencies and authenticated live test fixtures unavailable. |
| Provider sandbox/UAT/real-money path | NOT RUN | No partner credentials, test contracts or authorization evidence. |

## Counting note

The 13-case `npm run test:ubuntu-float` suite is included within the 25-case combined command. The 12-case focused rule/permission/security-contract run is also a subset. Count UbuntuFloat as 25 unique focused test cases, not 38. Counts above are suite results, not a count of all repository tests or production E2E cases.

Detailed stdout/stderr is preserved under `command-logs/` in this evidence directory.
