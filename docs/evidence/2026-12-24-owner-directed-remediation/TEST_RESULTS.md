# Test and static-gate results — 24 December 2026

## Summary

The Node-native portion of the repository CI test sequence was exercised in separate batches because the long root command exceeded the execution time limit. Across the 47 Node-native suite commands covered, **596 tests passed, 0 failed and 0 skipped**. This is not a complete `npm run test:ci` or CI pass: the Jest and Vitest stages were attempted separately and are blocked by absent installed dependencies.

## Runtime and build

| Command | Result | Evidence |
|---|---|---|
| `node -v` / `npm -v` | `v22.16.0` / `10.9.2`; below contract | Runtime gate log |
| `npm run check:runtime` | BLOCKED | `runtime-gate.log` |
| `npm run build:backend` | FAIL in this environment: cannot resolve declared package `pino` because backend dependencies are not installed | `backend-build.log` |
| `npm run build:frontend` | FAIL in this environment: `vite: not found` because frontend dependencies are not installed | `frontend-build.log` |
| `npm run test:backend:ci` | BLOCKED: `backend/node_modules/jest/bin/jest.js` is absent | `backend-jest-blocked.log` |
| `npm run test:frontend:ci` | BLOCKED: `vitest` executable is absent | `frontend-vitest-blocked.log` |
| `npm run validate:syntax` before source fix | FAIL: four parser diagnostics from the two misplaced shebangs | `syntax-before-fix.log` |
| `npm run validate:syntax` after source fix | PASS: 2,723 JS/TS-family files parsed | `syntax-after-fix.log` |

No dependency install was attempted on the unsupported Node/npm runtime. The `pino`, `vite`, Jest and Vitest declarations are present in package manifests/lockfiles; the problem observed here is their absence from `node_modules`.

## Static/source gates

| Command | Result | Meaning / limit |
|---|---|---|
| `npm run audit:theme` | PASS | Nine official colours, 97 CSS files, 17 theme contracts; static only |
| `npm run audit:organization` | PASS | 14 identity/profile/provenance checks |
| `npm run audit:contacts` | PASS | 9 official contact/tagline checks |
| `npm run check:financial` | PASS | 12 canonical financial source files; not runtime ledger proof |
| `npm run rbac:gate` | PASS | Static RBAC/tenant contracts; not adversarial DB/browser proof |
| `npm run check:zero-byte` | PASS | 201 baseline empty files accounted for; 0 new/unreviewed empty files |
| `npm run check:render-deploy-contract` | PASS | 32 repository-side hosting/build/health contracts; not live deployment verification |
| `npm run check:runtime-imports` | PASS with warning | Canonical financial import surface passes; 207 legacy/non-critical missing local import warnings remain |
| `npm run check:enterprise-contracts` | PASS | 11 control-plane contracts |
| `npm run check:performance-contract` | PASS | Static performance safety contract |
| `npm run check:ussd` | PASS | Provider-neutral callback and feature-gate contracts; no provider UAT |
| `npm run check:government-programmes` | PASS | Authorization, tenant, policy and feature-gate contracts; no external government funding proof |
| `npm run check:commercial-core` | PASS | Static commercial/billing contracts |
| `npm run check:billing-read` | PASS | Authenticated, tenant-bound GET-only billing read projection |
| `npm run check:faith-giving` | PASS | 22 contracts; not provider settlement proof |
| `npm run i18n:check` | PASS | 41 structural checks; 790 keys per locale (`en`, `sw`, `fr`, `ar`) |
| `npm run i18n:production-gate` | BLOCKED_HUMAN_REVIEW | 2,370 translation target approvals absent; non-English locales pending linguistic review; English source approval, Arabic RTL evidence and cross-locale browser E2E also missing |
| `npm run titech:critical-gates` | Contract PASS; release BLOCKED | Eight top-level P0/P1 release gates remain open |
| `npm run enterprise:master-gate` | `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; process exit 1 | 11 checks PASS, 3 WARN; 24 readiness rows are marked blocking, of which 23 remain outside PASS/VERIFIED; production approval false |

## Node-native suite execution

- First root-sequence batch: 541 PASS / 0 FAIL / 0 skipped across 41 suite summaries; command exceeded the execution time limit while executing the sequential chain.
- Continuation of remaining native suites: 34 PASS / 0 FAIL / 0 skipped across four suites.
- Chat readiness: 13 PASS / 0 FAIL / 0 skipped.
- i18n human-review mechanics: 8 PASS / 0 FAIL / 0 skipped.
- Combined unique commands represented in the declared test sequence: 596 PASS / 0 FAIL / 0 skipped across 47 Node-native suites.

The backend Jest and frontend Vitest stages remain blocked as shown above. The enterprise master-gate also generated a dependency-free golden-money-path reference harness result (`reports/evidence/golden-money-path-proof.json`): the harness passed timeout/reversal/idempotency/replay/ledger/tenant/reconciliation checks, but explicitly records zero real provider calls and zero real funds moved. Post-fix targeted regression reruns also passed 230 tests across 20 commands (overlapping with the native CI sequence): deployment contract, Render contract, startup contract, critical gates, pilot readiness, operating journey, Platform Home, dashboard brand, Admin dashboard, navigation placement/groups, group policies, UbuntuFloat, MindCare, inclusive onboarding, BankConnect, USSD, Government Programmes, organization and company contacts. Those reruns overlap with the 596 total and are not added again.

## What is not proven

No authenticated Playwright dashboard journey, browser accessibility review, cross-tenant database attack test, MongoDB replica-set test, Redis recovery/multi-instance test, MTN/Airtel UAT, provider settlement statement, actual journal posting, receipt delivery, statement reconciliation cycle, production smoke test, backup restore drill, independent penetration test or institutional pilot acceptance was executed.
