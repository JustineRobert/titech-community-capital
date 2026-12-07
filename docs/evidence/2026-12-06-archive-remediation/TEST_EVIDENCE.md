# Test and gate evidence

Execution environment: Node.js `v22.16.0`, npm `10.9.2`. Repository engine requirement: Node.js `>=24.15.0`, npm `>=11.0.0`. Project dependencies were not installed; `node_modules` was absent and package registry access was unavailable. Captured outputs are in `logs/`.

## Passed targeted tests

| Command | Result | Interpretation |
|---|---:|---|
| `npm run test:dashboard-brand` | 4/4 passed | Dashboard brand/theme contracts. |
| `npm run test:admin-dashboard-contract` | 9/9 passed | Admin dashboard contracts. |
| `npm run test:billing-read` | 11/11 passed | Billing read-only contracts and related unit tests. |
| `npm run test:bankconnect` | 19/19 passed | BankConnect tests and exception-queue contract. |
| `npm run test:agriculture-dashboard-contract` | 13/13 passed | Agriculture dashboard and domain contracts. |
| `npm run test:commercial:core` | 57/57 passed | Commercial core test runner. This may overlap the native transaction-revenue suite and is not added to it as unique coverage. |
| `node --test backend/tests/unit/commercial/transactionRevenue/*.test.mjs` | 49/49 passed | Native commercial transaction-revenue tests. |
| `node --test scripts/organization-profile-gate.test.mjs scripts/official-company-contact-gate.test.mjs` | 2/2 passed | Organization identity and contact test files. |

## Passed source/static gates

| Command | Result | Scope and limitation |
|---|---|---|
| `node scripts/official-theme-audit.mjs` | PASS | Confirms official palette, scans 87 CSS files with zero hard-coded official palette hex occurrences, and passes all 14 dashboard-theme contracts. Static audit; not a full browser screenshot audit of every route. |
| `node scripts/organization-profile-gate.mjs` | PASS | Product and legal organization profile contracts. |
| `node scripts/official-company-contact-gate.mjs` | PASS | Official contacts, legal presentation and shared contact source. |
| `node scripts/titech-rbac-gate.mjs` | PASS | 11 source policy/service contracts + 3 guardrails; does not prove database transactions, concurrency or mounted API authorization. |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial source files. Static evidence only; not a live provider-to-ledger flow. |
| `node scripts/enterprise-contract-contracts.mjs` | PASS | 11 control-plane source contracts. |
| `node scripts/enterprise-gate.mjs --all` | PASS with runtime warning | Structural syntax gate parsed 2,672 JavaScript/TypeScript-family files; actual runtime is below the repo pin. |
| `node scripts/enterprise-remediation-gate.mjs --full` | 5 PASS, 1 WARN, 0 FAIL | Node syntax validation passed for 2,136 Node-parseable backend files. One warning remains for CommonJS export seams in `.js` files under ESM package boundaries. |
| `node scripts/release-readiness-gate.mjs --audit` | PASS with warnings | Non-strict audit. Warns on runtime mismatch and 208 missing local-import candidates. |
| CSS parser (`tinycss2`) | PASS | `dashboard-theme.css` and `BillingDashboardPage.css`: zero CSS parse errors. |
| `node --check scripts/official-theme-audit.mjs` | PASS | Changed audit script syntax. |
| `node --check scripts/enterprise-remediation-gate.mjs` | PASS | Changed remediation gate script syntax. |

## Blocked or not verified

| Command/check | Result | Reason |
|---|---|---|
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED | Installed Node/npm (`22.16.0`/`10.9.2`) do not satisfy repository requirement (`>=24.15.0`/`>=11.0.0`). |
| `npm run build:frontend` | BLOCKED | `vite` is not installed because project dependencies are absent. |
| `npm run test:backend:ci` | BLOCKED | Backend Jest binary is absent (`backend/node_modules/jest/bin/jest.js`). |
| `npm run test:frontend:ci` | BLOCKED | `vitest` is not installed. |
| `npm run start:backend` | BLOCKED | Backend runtime dependencies are absent; startup reports missing package `dotenv`. |
| `node scripts/release-readiness-gate.mjs --strict` | BLOCKED | Strict gate rejects the observed Node runtime mismatch. The 208 missing-import candidates also remain warnings requiring triage. |
| `node scripts/production-approval-gate.mjs` | BLOCKED | Protected approval evidence is absent: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT`. |

`npm run build:backend` printed the repository's declared no-compilation contract message. This is not evidence of a dependency-backed backend build, startup, or runtime test.

## Important counting rule

The individual suites above have different scopes and some commercial commands may execute overlapping test files. Their counts must not be added together and described as a unique total. No claim is made that the historical 982-test baseline has been re-run in full.
