# Executed test and verification evidence — 9 December 2026

## Passed native tests

| Command | Result | Scope |
|---|---:|---|
| `node --test scripts/zero-byte-remediation-inventory.test.mjs` | 1/1 PASS | Historical/current empty-path reconciliation without inventing Git status |
| `node --test scripts/organization-profile-gate.test.mjs scripts/official-company-contact-gate.test.mjs` | 2/2 PASS | Company identity/contact/postal address and legal-surface source contracts |
| `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` | 33/33 PASS | Participant identity, alternate credentials, consent, insurer licensing, private evidence, transaction/session and feature-gate policies |
| `node --test backend/tests/unit/groups/group-wallet-policy.test.mjs backend/tests/unit/groups/group-invitation-policy.test.mjs backend/tests/unit/groups/group-contribution-capability.test.mjs` | 18/18 PASS | Group access, invitations, contribution readiness and account mapping fail-closed policies |
| `node --test scripts/tests/startup-failure-contract.test.mjs` | 4/4 PASS | Startup rejection, no false readiness and graceful shutdown exit-code contract |
| `node --test tests/goldenMoneyPath/goldenMoneyPathService.contract.test.cjs` | 7/7 PASS | ESM/CommonJS payment/settlement facade and strict fail-closed adapter contract |
| `node --test scripts/zero-byte-regression-gate.test.mjs` | 4/4 PASS | Exact empty baseline, new-empty rejection, changed/missing baseline and path traversal rejection |
| `node --test scripts/tests/sacco-registration-privacy-contract.test.mjs` | 2/2 PASS | Confirms legacy institution/identity drafts are not stored in browser storage and that the unapproved legacy page remains unmounted |

**Total across the eight separately executed commands:** 71 passing test cases, 0 failures, 0 skipped. This is a sum of the runs above; no coverage percentage is inferred.

Additional passed source gates:

- `node scripts/golden-money-path-proof.mjs` — PASS.
- `node scripts/enterprise-gate.mjs --syntax` — PASS; 2,677 JS/TS-family files parsed.
- `node scripts/official-theme-audit.mjs` — PASS; 87 CSS files, 17 dashboard theme contracts.
- `node scripts/organization-profile-gate.mjs` — PASS.
- `node scripts/official-company-contact-gate.mjs` — PASS.
- `node scripts/financial-static-gate.mjs` — PASS; 12 canonical financial files.
- `node scripts/rbac-security-gate.mjs` — PASS.
- `node scripts/runtime-import-audit.mjs` — canonical financial surface PASS; 208 non-canonical/legacy import warnings remain.
- `node scripts/zero-byte-regression-gate.mjs` — PASS for the 201-entry known-empty baseline; no new zero-byte paths.
- `node scripts/titech-enterprise-master-gate.mjs` — exit 0 with state `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`, 23 unresolved blockers.
- `npm run build:backend` — PASS, but the package script explicitly describes validation only; it does not compile or prove runtime execution.

## Root CI preflight result

`npm run test:ci` was executed. The dependency-free native stage completed **485/485 test cases across 35 test-output batches, with 0 failures and 0 skipped tests**. The command then attempted `npm run test:backend:ci` and stopped because `backend/node_modules/jest/bin/jest.js` is missing. The new `test:zero-byte` suite is present in this root CI command and executed successfully. Since the overall `test:ci` process returned exit code 1 at backend Jest, the root pipeline is **PARTIAL/BLOCKED**, not fully green.

`npm run check` was also executed. It stopped at `check:runtime` because Node `22.16.0` and npm `10.9.2` are below the declared minimums; later lint/format gates in that chained command did not run.

## Blocked or failed environment-dependent checks

| Command/check | Actual result | Cause |
|---|---|---|
| `npm run check:runtime` | BLOCKED | Node 22.16.0/npm 10.9.2 below declared Node >=24.15.0/npm >=11.0.0 |
| `npm run build:frontend` | FAIL | `vite: not found`; dependencies are not installed |
| `npm run test:backend` | FAIL | `backend/node_modules/jest` is absent (`MODULE_NOT_FOUND`) |
| `npm run test:frontend:ci` | FAIL | `vitest: not found` |
| `npm run lint:backend` | FAIL | `eslint: not found` |
| `npm run lint:frontend` | FAIL | `eslint: not found` |
| MongoDB replica-set / Redis integration | NOT RUN | Services were not available/configured in this execution environment |
| Browser E2E / screenshots / visual regression | NOT RUN | Frontend dependencies and browser automation runtime were absent |
| Real provider sandbox or settlement / bank connection | NOT RUN | No authorized provider runtime/credentials or external test evidence supplied |
| Backup/restore and deployment rollback drill | NOT RUN | No operational recovery environment/credentials supplied |

The full `npm run check` and `npm run test:ci` chains are not claimed PASS. The supported runtime gate is first in `check`, and dependency-backed portions of `test:ci` cannot execute in this environment.
