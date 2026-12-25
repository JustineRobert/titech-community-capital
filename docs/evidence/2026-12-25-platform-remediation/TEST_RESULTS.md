# Test and gate results — 25 December 2026

All commands below were run against the extracted user-supplied archive. Logs are preserved in `command-logs/`.

| Command / area | Result | Evidence / interpretation |
|---|---|---|
| `npm run check:runtime` | BLOCKED | Node 22.16.0 / npm 10.9.2; repository requires Node >=24.15.0 / npm >=11. |
| `npm run audit:theme` | PASS | 25/25 checks; 97 CSS files scanned; zero hard-coded official palette occurrences; 17 dashboard theme contracts; 35 stylesheets with explicit dark-mode selectors. |
| `npm run audit:organization` | PASS | 14 organization-profile checks. |
| `npm run audit:contacts` | PASS | 9 contact/LinkedIn/footer/tagline checks. |
| `npm run validate:syntax` | PASS | 2,723 JS/TS-family source files parsed; runtime warning retained. |
| `npm run check:financial` | PASS | 12 canonical financial files checked. Static/source gate only. |
| `npm run rbac:gate` | PASS | RBAC source/security gate; not adversarial live tenant E2E. |
| `npm run check:enterprise-contracts` | PASS | 11 control-plane contracts checked. |
| `npm run check:zero-byte` | PASS | All 201 baseline zero-byte entries unchanged; no unreviewed new empty files. 189 historical entries still require owner/Git-history disposition. |
| `npm run check:runtime-imports` | PASS with warning | 2,163 backend files scanned; 207 legacy/non-critical missing local imports; canonical financial surface has zero missing imports and zero mixed-module violations. |
| `npm run titech:hosting-gate` | PASS | Repository-side hosting/configuration contract only. |
| `npm run titech:implementation-gate` | PASS | Canonical bootstrap and official theme source contract. |
| `npm run titech:critical-gates` | PASS / RELEASE BLOCKED | Gate definitions are valid; release status BLOCKED with 8 open release gates. |
| `npm run test:dashboard-brand` | PASS | 7/7 tests. |
| `npm run test:organization` | PASS | 4/4 tests. |
| `npm run test:company-contacts` | PASS | 1/1 tests. |
| `npm run test:mindcare` | PASS | 10/10 tests. |
| `npm run test:ubuntu-float` | PASS | 13/13 tests. |
| `npm run test:e2e:golden-money-path` | PASS — simulator/reference only | 7/7 contract tests plus proof harness. Harness reports zero real provider calls and zero real funds moved. |
| `npm run test:ci` | INCOMPLETE / FAIL AT MISSING DEPENDENCY | 575 Node-native TAP tests passed across 45 blocks; then backend Jest could not load because `backend/node_modules/jest/bin/jest.js` is absent. Full CI did not pass. |
| `npm run build:backend` | FAIL / ENVIRONMENT BLOCKED | Backend ESM bootstrap cannot import absent package `pino`. |
| `npm run build:frontend` | FAIL / ENVIRONMENT BLOCKED | `vite: not found`; no frontend dependencies installed. |
| `npm run i18n:production-gate` | BLOCKED_HUMAN_REVIEW | 2,370 target entries lack qualified human approval; English source approval pending; Arabic RTL and cross-locale browser E2E missing. |
| `npm run chat:production-gate` | BLOCKED | 17 checks PASS / 2 BLOCKED: Redis Socket.IO adapter and authenticated multi-user Playwright E2E. |
| `npm run production:approval-gate` | BLOCKED | Missing protected approval evidence: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT`. |

## Interpretation

The source/static work is materially stronger than an untested mock-up, but these checks do not prove production operation. No clean install under the supported runtime, full Jest/Vitest suites, browser Playwright dashboard journey, authenticated cross-tenant adversarial test, MongoDB/Redis integration, provider UAT, actual settlement, institutional pilot, backup/restore drill or deployed-SHA reconciliation was executed.
