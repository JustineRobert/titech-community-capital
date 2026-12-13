# Test and source-gate results — 12 December 2026

All commands ran from the extracted archive root under Node 22.16.0/npm 10.9.2. Results are source/unit/contract checks unless explicitly stated. They do not prove database, browser, provider or production behavior.

| Command | Result | Meaning / limitation |
|---|---|---|
| `npm run test:government-programmes` | PASS 20/20 | Existing 13 policy-unit tests plus seven new PDM/Emyooga discovery contracts; wired into the existing programme test task used by `test:ci` |
| `node scripts/government-programme-contract-gate.mjs` | PASS 17/17 | Static API, auth/tenant, permission, transaction, consent, financial boundary and feature-flag contracts |
| `node --test scripts/tests/navigation-registry-contract.test.mjs scripts/tests/navigation-routes-contract.test.mjs scripts/tests/navbar-discovery-contract.test.mjs` | PASS 11/11 | Navigation and route registry source contracts |
| `node scripts/official-theme-audit.mjs` | PASS | 9 official palette values, light/dark runtime, 88 CSS files, 0 hard-coded palette occurrences in those CSS files, 17 dashboard contracts |
| `node scripts/organization-profile-gate.mjs` | PASS 14 checks | Product/entity/contact/provenance and production flag contract |
| `node scripts/official-company-contact-gate.mjs` | PASS 9 checks | Owner-supplied email/phone/WhatsApp and active tagline contract |
| `node scripts/financial-static-gate.mjs` | PASS 12 canonical files | Static financial safeguards only |
| `node scripts/rbac-security-gate.mjs` | PASS | Static RBAC gate only; no authenticated runtime escalation tests |
| `node scripts/i18n-validation.mjs` | PASS 33 checks | Locale key parity: EN 608/608; SW/FR/AR 608/608 each, but human review remains pending for SW/FR/AR |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | 201 known zero-byte paths unchanged; 189 still require owner/Git-history review; 10 successor confirmations; 1 generated build artifact pending; 1 intentional marker |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,697 JavaScript/TypeScript-family files parsed; runtime warning notes Node below target |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED, exit 1 | Observed Node 22.16.0/npm 10.9.2 below declared Node >=24.15.0/npm >=11 |

## Not run / not established

- `npm ci`, backend/frontend dependency installation.
- Frontend production build, backend startup and health/readiness.
- Browser Playwright/Cypress E2E, screenshots, responsive visual QA, keyboard and screen-reader checks.
- Real MongoDB replica-set integration, transactions, indexes, rollback, concurrency or cross-tenant DB tests.
- Redis integration, background job recovery and replay.
- Authenticated API runtime tests.
- Provider sandbox, MTN/Airtel/bank connectivity, settlement or reconciliation.
- Live government/MSC/PDMIS/PBMIS integration or external approvals.
- Backup restore, load/chaos testing, penetration testing or staging deployment.

The full root `npm run check`, `npm run test:ci`, and `npm run build` were not run because the executor does not meet the declared Node/npm contract and the archive has no installed dependencies. No skipped test is counted as a pass.
