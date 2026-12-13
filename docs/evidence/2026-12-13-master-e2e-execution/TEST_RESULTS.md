# Test and verification results — 13 December 2026

All results below were executed against the extracted uploaded archive in this environment. Native source-contract tests and static checks are not substitutes for database-backed or browser E2E.

| Check / command | Result | Scope / qualification |
|---|---:|---|
| `node --test backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs scripts/tests/government-programme-discovery-contract.test.mjs` | **21/21 PASS** | PDM/Emyooga policy and navigation/discovery source contracts. |
| `node scripts/government-programme-contract-gate.mjs` | **17/17 PASS** | Tenant/RBAC/policy/non-posting financial static contracts. |
| `node --test scripts/tests/render-deploy-contract-gate.test.mjs` | **6/6 PASS** | Deployment contract negative/positive unit tests. |
| `node scripts/render-deploy-contract-gate.mjs` | **PASS** | Repository-side Render/Vercel deployment contract; not live deployment. |
| `node --test scripts/tests/deployment-contract.test.mjs scripts/tests/startup-failure-contract.test.mjs` | **8/8 PASS** | Production entrypoint and startup failure contracts. |
| `node --test scripts/tests/sacco-registration-privacy-contract.test.mjs scripts/tests/sacco-vsla-onboarding-contract.test.mjs` | **8/8 PASS** | Confirms guarded/unmounted legacy onboarding and safe group/financial UI contracts; not a working onboarding E2E. |
| `node scripts/official-theme-audit.mjs` | **24/24 PASS** | Official palette, logo/theme wiring, 88 non-brand CSS files, 17 dashboard theme roots. |
| `node scripts/organization-profile-gate.mjs` | **PASS** | Official product/entity/ERN/profile source consistency. |
| `node scripts/official-company-contact-gate.mjs` | **9/9 PASS** | Official email/phone/WhatsApp/postal source; no obsolete active tagline. |
| `node scripts/financial-static-gate.mjs` | **12 canonical files PASS** | Source-level financial static contract only. |
| `node scripts/rbac-security-gate.mjs` | **25 checks PASS** | Source/policy RBAC static gate; not live adversarial API/browser execution. |
| `node scripts/zero-byte-regression-gate.mjs` | **PASS** | 201 historical zero-byte entries reconciled; 0 new unreviewed empty files. 189 still require owner/Git-history review, 10 have successor evidence, 1 build artifact awaits successful build and 1 marker is intentional. |
| `node scripts/titech-implementation-gate.mjs` | **PASS** | Canonical bootstrap/theme source contract. |
| `node scripts/titech-hosting-gate.mjs` | **PASS** | Hosting artifacts, production templates, PWA, edge and Compose source contracts. |
| `node scripts/enterprise-gate.mjs --syntax` | **PASS** | 2,697 executable JS/TS-family files parsed; warning: local Node is below project target. |
| `node scripts/runtime-auth-browser-audit.mjs` | **PASS** | Static auth/browser storage and runtime safety audit. |
| `node scripts/frontend-runtime-audit.mjs` after comment correction | **PASS WITH WARNINGS** | 11 PASS, 0 FAIL, 1 WARN: no `frontend/dist` exists, so bundle-level checks are unavailable. |
| `node --test scripts/frontend-runtime-audit.test.mjs` | **2/2 PASS** | Vite/React frontend runtime contracts. |
| `node scripts/runtime-import-audit.mjs` | **PASS for canonical financial surface** | 2,151 backend files scanned; 208 legacy/non-critical missing-import warnings remain; canonical financial surface has 0 missing local imports and 0 mixed-module violations. |
| `npm run test:ci` | **523 TAP test executions / 39 TAP blocks / 0 failures / 0 skips; then FAIL/BLOCKED** | Native CI preflight reached backend Jest, which is absent (`backend/node_modules/jest/bin/jest.js`). The 523 are executions, not unique non-overlapping coverage. |
| `node scripts/titech-supported-runtime-gate.mjs` | **BLOCKED** | Host Node `22.16.0`, npm `10.9.2`; project requires Node `>=24.15.0`, npm `>=11.0.0`. |
| `npm run install:all` | **BLOCKED** | Safe installer correctly refused unsupported runtime before installation. |
| `npm --prefix frontend run build` | **BLOCKED (exit 127)** | `vite: not found`; dependencies are absent. |
| `npm --prefix backend run build` | **BLOCKED** | Bootstrap ESM import cannot resolve missing package `pino`; dependencies are absent. |

## Not run / not verified

- Browser Playwright E2E, screenshots, responsive visual render, accessibility tree/keyboard journey: **NOT RUN**.
- MongoDB replica-set transactions, persistent integration data and transaction rollback: **NOT RUN**.
- Redis integration, distributed locks, queue/worker restart/recovery: **NOT RUN**.
- Two-tenant API/browser adversarial tests: **NOT RUN**.
- MTN/Airtel provider sandbox callbacks/settlement and live payment: **NOT RUN**.
- PDMIS/PBMIS, Ministry/MSC or Emyooga official integrations: **NOT CONNECTED / NOT AUTHORIZED**.
- Backup/restore drill and reconstruction of live balances from ledger: **NOT RUN**.
- Render configuration/logs, deployed commit, health/readiness and live browser E2E: **NOT VERIFIED**.
- GitHub push, pull request, merge or exact remote commit SHA: **NOT ESTABLISHED**.

No tests were marked as browser E2E or production tests when they were source-only contracts.
