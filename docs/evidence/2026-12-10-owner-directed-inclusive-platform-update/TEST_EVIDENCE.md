# Test and verification evidence — 10 December 2026

All commands below were executed against the extracted owner-supplied source archive in this workspace. They are source/static/contract checks unless explicitly described as unit tests. Raw outputs are retained under `logs/`.

## Passed checks

| Command | Result | Evidence / scope |
|---|---:|---|
| `node scripts/official-company-contact-gate.mjs` | PASS | 9 checks; includes exact LinkedIn URL, profile/brand/footer consistency, accessible link label, `_blank` and `noopener noreferrer`, official identity/contact values, and active tagline |
| `node scripts/official-theme-audit.mjs` | PASS | 24 checks; 9-colour palette, 87 frontend CSS files, 0 hard-coded official palette literals in scanned CSS, 17 dashboard theme contracts, explicit light/dark runtime |
| `node scripts/organization-profile-gate.mjs` | PASS | 14 checks including product/company identity, ERN provenance, postal address caveat, shared official contacts, theme consistency and `productionApproved=false` |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,682 executable JS/TS-family files parsed; gate warns local Node is below the repository target |
| `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` | PASS | 33/33 tests; participant/partner/insurer/consent/route/policy contracts |
| `node --test scripts/official-company-contact-gate.test.mjs` | PASS | 1/1 regression test |
| `node --test scripts/zero-byte-regression-gate.test.mjs` | PASS | 4/4 policy regression tests |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | 201 baseline empty files match the existing inventory; 0 new unreviewed empty files |
| `node scripts/render-deploy-contract-gate.mjs` | PASS | 32 deployment-contract checks |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial files checked |
| `node scripts/rbac-security-gate.mjs` | PASS | RBAC security source gate |
| `node scripts/check-conflicts.js` | PASS | No merge-conflict markers across 4,463 scanned files |
| `node scripts/titech-hosting-gate.mjs` | PASS | 7 hosting/theme implementation source checks |

## Blocked checks (expected fail-closed outcomes)

| Command | Result | Reason |
|---|---:|---|
| `npm run check` | BLOCKED (exit 1) | Runtime gate reports Node `22.16.0` and npm `10.9.2`; repository requires Node `>=24.15.0` and npm `>=11.0.0`. |
| `node scripts/production-approval-gate.mjs` | BLOCKED (exit 1) | Protected approval evidence is absent: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT`. This is the correct fail-closed outcome. |

## Not run / not established

- Clean `npm ci` for root/backend/frontend: not attempted under unsupported Node/npm; no `node_modules` directories are present.
- Frontend Vite production build, Vitest, backend Jest, ESLint, format checks: dependencies absent and top-level runtime check blocks first.
- Backend production server start and live HTTP checks: not run.
- MongoDB replica-set/transaction integration, Redis runtime/concurrency/recovery checks: not run.
- Browser Playwright/Cypress E2E and dashboard visual screenshots: not run.
- Live MTN/Airtel/provider outcome, insurer premiums, bank data, settlement and ledger reconciliation: not run.
- Live Render settings, full deployment logs, deployed SHA and public service behavior: not accessed in this archive-local run.
- Independent security/penetration testing, backup/restore and rollback drills: not run.

A passing static gate or unit test does not establish a deployed, licensed, legally approved or production-ready financial service. The package remains **NOT READY**, with `productionApproved=false`.
