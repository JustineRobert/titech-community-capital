# Test and gate evidence — 6 December 2026

All logs and exit codes referenced below are stored in `logs/`. Tests marked native are local `node --test` or npm-script executions. Passing a source-contract test does not prove a live service, database transaction or end-to-end deployment.

## Native tests — 198 passed, 0 failed

| Area | Command | Result |
|---|---|---:|
| Inclusive onboarding | `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` | 33/33 PASS |
| Core dashboard brand | `node --test scripts/tests/core-dashboard-brand-contract.test.mjs` | 5/5 PASS |
| Admin dashboard contract | `npm run test:admin-dashboard-contract` | 9/9 PASS |
| Billing read | `npm run test:billing-read` | 11/11 PASS |
| BankConnect | `npm run test:bankconnect` | 19/19 PASS |
| Agriculture dashboard | `npm run test:agriculture-dashboard-contract` | 13/13 PASS |
| Commercial core | `npm run test:commercial:core` | 57/57 PASS |
| Transaction revenue | `node --test backend/tests/unit/commercial/transactionRevenue/*.test.mjs` | 49/49 PASS |
| Organization/contact | `node --test scripts/organization-profile-gate.test.mjs scripts/official-company-contact-gate.test.mjs` | 2/2 PASS |
| **Total** | **9 suites** | **198/198 PASS** |

## Static and source gates

| Gate | Command | Result / scope |
|---|---|---|
| Organization profile | `node scripts/organization-profile-gate.mjs` | PASS; 14 profile/identity checks |
| Official contacts and active tagline | `node scripts/official-company-contact-gate.mjs` | PASS; 8 checks; 378 frontend source/config files scanned |
| Official palette/theme | `node scripts/official-theme-audit.mjs` | PASS; 87 CSS files scanned; 17 dashboard-theme contracts; no official palette literals in non-brand CSS |
| RBAC | `node scripts/titech-rbac-gate.mjs` | PASS; 11 source contracts + 3 guardrails; static only |
| Financial static | `node scripts/financial-static-gate.mjs` | PASS; 12 canonical financial files |
| Enterprise contracts | `node scripts/enterprise-contract-contracts.mjs` | PASS; 11 contracts |
| Syntax/structure | `node scripts/enterprise-gate.mjs --all` | PASS; 2,673 JS/TS-family files parsed; runtime version warning |
| CSS parser | `tinycss2` parse of changed CSS files | PASS; InclusiveOnboardingPage.css 43 top-level nodes / 0 errors; dashboard-theme.css 15 / 0 errors |
| Enterprise remediation audit | `node scripts/enterprise-remediation-gate.mjs --full` | Completed once: 5 PASS / 1 WARN (ESM/CJS export seams); later repeat attempt TIMEOUT and not counted as final rerun pass |

## Blocked or not run

| Check | Status | Evidence/limitation |
|---|---|---|
| Supported runtime | BLOCKED | Node 22.16.0 and npm 10.9.2; requirement Node >=24.15.0 and npm >=11.0.0 |
| Full backend/frontend suite and builds | NOT RUN | root/backend/frontend dependencies absent; don't claim Jest/Vitest/build pass |
| Strict release readiness | NOT RUN / TIMEOUT | process did not complete within execution window |
| Production approval | BLOCKED | protected approval evidence values are absent |
| MongoDB replica-set transaction test | NOT RUN | no transaction-capable MongoDB environment supplied |
| RBAC cross-tenant HTTP/API tests | NOT RUN | source gate is not runtime API proof |
| Redis replay/concurrency/revocation | NOT RUN | no Redis integration environment supplied |
| Live/sandbox MTN or Airtel payments | NOT RUN | no credentials/provider test environment; no transaction initiated |
| Insurance provider/premium/coverage activation | NOT RUN | no canonical premium payment adapter; capability flags remain off |
| Browser E2E / accessibility visual QA | NOT RUN | no browser test runtime/dependency setup |
| Penetration test / backup-restore drill | NOT RUN | external operational exercise not available |
| Regulatory, legal, insurer and institutional authorization | NOT VERIFIED | external evidence must be supplied and independently checked |

**Do not interpret any source/static gate as proof of production readiness.**
