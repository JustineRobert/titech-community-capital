# Test results — 19 December 2026 source overlay

All exact logs are stored in `logs/`. Tests below were executed against the extracted and modified archive, using Node `v22.16.0` (not the repository-supported runtime).

## Focused Node-native suites

| Suite | Command | Result | Layer |
|---|---|---:|---|
| Locale request, i18n core, stored locale preferences and TITechChat resource contracts | `node --test backend/tests/unit/platform/requestLocale.test.mjs scripts/i18n-core.test.mjs scripts/locale-preferences.test.mjs scripts/tests/chat-i18n-contract.test.mjs` | **37 passed / 0 failed / 0 skipped** | Unit + static contract |
| Existing payroll module | `node --test backend/tests/unit/payroll/*.mjs` | **14 passed / 0 failed / 0 skipped** | Node-native service/policy contract |
| Existing EduFinance backend | `node --test backend/tests/unit/edufinance/*.test.mjs` | **17 passed / 0 failed / 0 skipped** | Node-native service/policy contract |
| Existing EduFinance frontend form/API contracts | `node --test frontend/src/pages/edufinance/__tests__/*.test.mjs` | **9 passed / 0 failed / 0 skipped** | Frontend source contract |
| Existing inclusive onboarding/refugee/insurer policy suite | `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` | **34 passed / 0 failed / 0 skipped** | Node-native policy/security contract |

**Total: 111 distinct tests passed; 0 failed; 0 skipped.** These are not full database-backed or browser E2E tests; they cover the specified native unit and source-contract suites.

## Static and source gates

| Gate | Result | Detail |
|---|---|---|
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,716 executable JavaScript/TypeScript-family files parsed; warning that Node 22 is below the declared runtime. |
| `node scripts/i18n-validation.mjs` | PASS | 37 structural checks; 748/748 keys in each of en/sw/fr/ar; no missing/empty/interpolation mismatches. `productionEligible=false`. |
| `node scripts/official-theme-audit.mjs` | PASS | 25 checks; 96 CSS files; 0 hard-coded official palette literals in scanned non-brand CSS; 17 dashboard contracts. |
| `node scripts/organization-profile-gate.mjs` | PASS | 14 checks. |
| `node scripts/official-company-contact-gate.mjs` | PASS | 9 checks, including tagline and official contact consistency. |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial files checked. |
| `node scripts/rbac-security-gate.mjs` | PASS | Static RBAC gate. |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | 201 baseline zero-byte entries unchanged; no unreviewed new zero-byte files. |
| `node scripts/production-approval-gate.mjs` | BLOCKED | Missing protected evidence: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT`. |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED | Node 22.16.0/npm 10.9.2 vs Node >=24.15.0/npm >=11.0.0. |
| `node scripts/i18n-production-gate.mjs` | BLOCKED_HUMAN_REVIEW | Details in `OPEN_BLOCKERS.md`; zero reviewer profiles/approvals and no Arabic RTL/browser evidence. |

## Builds attempted

| Command | Result | Actual error |
|---|---|---|
| `npm --prefix backend run build` | FAIL | Backend bootstrap ESM import fails because package `pino` is not installed (`ERR_MODULE_NOT_FOUND`). |
| `npm --prefix frontend run build` | FAIL | `vite: not found`, exit 127. |

The archive did not include root/backend/frontend `node_modules`; network/DNS was not available to install locked dependencies. The source syntax gate is not a substitute for a dependency-complete build.

## Not run / not proven

- Full root CI (`npm run check`, `npm run test:ci`) and full backend Jest/frontend Vitest suites.
- MongoDB replica-set transactions, Mongoose integration and actual persistent rollback.
- Redis session, distributed Socket.IO or worker behavior.
- Playwright authenticated browser E2E, four-locale route-by-route visual E2E, Arabic RTL acceptance, mobile screenshots and accessibility testing.
- Cross-tenant browser adversarial flows.
- Golden EduFinance path from verified school through funded lender disbursement, settlement, school receipt and repayments.
- Payroll from employer KYB and employee beneficiary verification through actual provider settlement, payroll fee posting and employer reconciliation.
- MTN/Airtel/M-Pesa/bank/aggregator sandbox UAT or production API execution.
- Live Vercel and Render deployment identity/readiness/commit verification.
- Security penetration testing, backup restore/DR or load testing.

No live money transaction was initiated.
