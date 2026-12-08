# Test and gate evidence

All logs are stored beside this document in `logs/`. A PASS means the named command completed in this local environment; it does not imply deployed or production E2E.

## Focused Node-native suites

| Suite | Result | Log |
|---|---:|---|
| PensionConnect three-way comparison | 17/17 PASS | `logs/pensionconnect-native.log` |
| BankConnect module + exception queue | 19/19 PASS | `logs/bankconnect-native.log` |
| Inclusive onboarding | 33/33 PASS | `logs/inclusive-onboarding-native.log` |
| Admin dashboard contracts | 9/9 PASS | `logs/admin-dashboard-native.log` |
| Billing read model/dashboard | 11/11 PASS | `logs/billing-read-native.log` |
| Commercial transaction revenue | 49/49 PASS | `logs/transaction-revenue-native.log` |
| Commercial core | 57/57 PASS | `logs/commercial-core.log` |
| Golden Money Path module contracts | 7/7 PASS | `logs/golden-money-contract.log` |
| SACCO/VSLA onboarding contracts | 6/6 PASS | `logs/sacco-onboarding-native.log` |
| Financial product rules | 5/5 PASS | `logs/financial-product-rules.log` |
| Zero-byte inventory regression | 1/1 PASS | `logs/zero-byte-inventory-test.log` |

The focused suites overlap with the root CI preflight and with each other. Do not sum the rows as unique test cases.

## Repository gates

| Gate | Result | Log |
|---|---|---|
| Official theme audit | PASS | `logs/theme-audit.log` |
| Organization profile gate | PASS | `logs/organization-gate.log` |
| Official contacts/tagline gate | PASS | `logs/contacts-gate.log` |
| Financial static gate | PASS (12 canonical files checked) | `logs/financial-static-gate.log` |
| RBAC source gate | PASS | `logs/rbac-gate.log` |
| Canonical implementation gate | PASS | `logs/implementation-gate.log` |
| Hosting artifact gate | PASS (artifact/contracts only) | `logs/hosting-gate.log` |
| Syntax gate | PASS (2,673 JS/TS-family files parsed) | `logs/syntax-gate.log` |
| Runtime import audit | PASS with findings | `logs/runtime-import-audit.log` |
| Repository completeness audit | PASS_WITH_FINDINGS | `logs/repository-completeness.log` |
| Enterprise master gate | PASS as a report, status has open blockers | `logs/enterprise-master-gate.log` |
| Release-readiness source audit | PASS with warnings | `logs/release-readiness-audit.log` |
| Zero-byte inventory generation | PASS | `logs/zero-byte-inventory.log` |

## Blocked commands

| Command / check | Result | Reason |
|---|---|---|
| `npm run check:runtime` | BLOCKED | Node 22.16.0/npm 10.9.2 below required Node >=24.15.0/npm >=11 |
| `npm run build:frontend` | BLOCKED | Vite executable missing (`vite: not found`) |
| `npm run test:backend:ci` | BLOCKED | Backend Jest dependency missing (`backend/node_modules/jest/bin/jest.js`) |
| `npm run test:frontend:ci` | BLOCKED | Vitest executable missing (`vitest: not found`) |
| `npm run test:ci` | PARTIAL, exit 1 | 479 passing test executions across 34 batches before chained backend Jest failure; 0 failures/0 skips among executed batches |
| Production approval gate | BLOCKED | Required protected approval evidence variables/reference/expiry not present |
| Browser E2E | NOT RUN | Browser binary exists, but Playwright/Puppeteer test tooling is absent and Vite build could not be produced |
| MongoDB/Redis integration | NOT RUN | No local `mongod` or `redis-server`; replica-set and Redis test service unavailable |

## Audit-count caution

The runtime import audit reported 208 broad missing local imports (with zero on the selected canonical financial surface). The separate repository completeness audit reported 297 missing local-import edges. They use different scopes/rules and are not interchangeable counts or proof of 505 runtime failures. Review each finding in the corresponding machine output before remediation.
