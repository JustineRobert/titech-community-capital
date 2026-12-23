# Test results — 23 December 2026

## Runtime and execution boundary

Observed runtime: Node.js `v22.16.0`, npm `10.9.2`. Repository contract: Node.js `>=24.15.0`, npm `>=11.0.0`; `.nvmrc` and `.node-version` both specify `24.15.0`, and `.npmrc` sets `engine-strict=true`. Root, backend and frontend `node_modules` directories are absent. Clean installation was not attempted on the unsupported runtime.

## Focused checks re-executed

| Command | Result | Scope |
|---|---|---|
| `node scripts/official-theme-audit.mjs` | PASS | 25 checks; nine palette values, 97 CSS files, 17 dashboard/theme contracts |
| `node scripts/official-company-contact-gate.mjs` | PASS | Nine official identity/contact/tagline checks across 391 frontend source/config files |
| `node scripts/organization-profile-gate.mjs` | PASS | 14 identity/profile/provenance/production-gate checks |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial source files |
| `node scripts/rbac-security-gate.mjs` | PASS | Source-level RBAC/tenant contract |
| `node scripts/ussd-contract-gate.mjs` | PASS | Provider callback and feature-flag contract |
| `node scripts/render-deploy-contract-gate.mjs` | PASS | Repository hosting/start/build/health route contract |
| `node scripts/i18n-validation.mjs` | PASS, `productionEligible=false` | 41 structural checks; 790/790 keys per locale for `en`, `sw`, `fr`, `ar` |
| Focused `node --test` batch (listed below) | PASS 60 / FAIL 0 | i18n, Ugandan language catalogue, offline outbox owner, SACCO privacy/group contracts, MindCare and UbuntuFloat policy/route contracts |

Focused batch command:

```bash
node --test \
  scripts/i18n-core.test.mjs \
  scripts/uganda-language-catalogue.test.mjs \
  scripts/tests/offline-outbox-owner.test.mjs \
  scripts/tests/sacco-registration-privacy-contract.test.mjs \
  scripts/tests/sacco-vsla-onboarding-contract.test.mjs \
  scripts/tests/mindcare-discovery-contract.test.mjs \
  backend/tests/unit/mindcare/mindcare.featureFlags.test.mjs \
  backend/tests/unit/ubuntu-float/route-contract.test.mjs \
  backend/tests/unit/ubuntu-float/ubuntuFloat.policy.test.mjs
```

The focused 60 are not added to the root CI count because several suites overlap.

## Root CI chain

`npm run test:ci` executed 45 Node/TAP suite summaries with **575 PASS / 0 FAIL / 0 skipped**. The chain then exited **1** when `backend/tests` attempted to load `backend/node_modules/jest/bin/jest.js`, which is absent. Frontend Vitest, later Chat readiness and i18n human-review stages were not reached by that command. The result is not a green full CI run.

## Build attempts

| Command | Exit | Actual result |
|---|---:|---|
| `npm run build:backend` | 1 | Backend syntax checks passed; ESM bootstrap import failed because package `pino` is declared/locked but not installed in `backend/node_modules`. |
| `npm run build:frontend` | 127 | `vite: not found`; `vite` is declared/locked but frontend dependencies are not installed. |
| Clean `npm ci` | NOT RUN | Runtime contract mismatch and `engine-strict=true`; no engine bypass used. |

These are dependency-installation/runtime blockers, not evidence that the manifests lack `pino` or `vite` declarations.

## What these checks do not prove

No authenticated browser E2E, real Playwright journey, MongoDB replica-set integration, Redis recovery/multi-instance test, real provider callback, provider UAT, settlement evidence, ledger posting, reconciliation cycle, production deployment smoke test or independent security penetration test was executed. Unit/static passes must not be represented as those tests.
