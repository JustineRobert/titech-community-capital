# Test and gate results

## Focused checks rerun from the uploaded source

| Command | Result |
|---|---:|
| `npm run test:operating-journey` | 5/5 pass |
| `npm run test:platform-home` | 13/13 pass |
| `npm run test:payroll-workflow` | 5/5 pass |
| `npm run test:mindcare` | 10/10 pass |
| `npm run test:ubuntu-float` | 13/13 pass |
| `npm run test:i18n:native` | 28/28 pass |
| `npm run test:organization` | 4/4 pass |
| `npm run test:company-contacts` | 1/1 pass |
| `npm run check:financial` | PASS — 12 canonical financial files checked |
| `npm run rbac:gate` | PASS |
| `npm run audit:theme` | PASS — 25/25 theme checks; 17 dashboard contracts; 97 non-brand CSS files scanned |
| `npm run audit:organization` | PASS |
| `npm run audit:contacts` | PASS — 391 frontend source/config files scanned |
| `npm run i18n:check` | PASS — 41/41 structural checks; 790 keys in each of en/sw/fr/ar |
| `npm run validate:syntax` | PASS — 2,722 JavaScript/TypeScript-family files parsed after this session's edits |

The first eight native test commands total 79 passing assertions. Separately, this session added and passed:

- `npm run test:fraudlog-encryption` — 7/7.
- `npm run test:logging-diagnostics` — 5/5.
- `npm run test:csv-export` — 4/4.

The root `package.json` registers all three new test commands (`test:fraudlog-encryption`, `test:logging-diagnostics`, and `test:csv-export`) in its `test:ci` sequence. The captured root CI attempt completed 566 Node-native assertions before the CSV command was added, then failed at the missing Jest executable; the CSV command was run and passed separately after registration.

These are targeted test results, not full application or production verification.

## Root CI attempt

`npm run test:ci` executed 566 Node-native TAP assertions with **566 passed, 0 failed, 0 skipped**. It then stopped when the backend Jest executable was not installed at `backend/node_modules/jest/bin/jest.js`. Backend Jest and frontend CI did not run. Do not report the root CI command as passed.

## Runtime and build blockers

- `npm run check:runtime`: BLOCKED. Node `22.16.0` and npm `10.9.2` are below the repository contract of Node `>=24.15.0` and npm `>=11.0.0`.
- `npm run build`: BLOCKED during backend bootstrap import because package `pino` is absent. The chained frontend/Vite build was not reached; Vite is also not installed.
- Full clean install was not attempted under an unsupported runtime.
- No MongoDB replica-set, Redis, browser/Playwright, payment-provider sandbox or live provider execution was available.

## Enterprise and critical gates

- `npm run enterprise:remediation:gate`: final outcome 5 PASS, 0 FAIL, 1 WARN; exit code 1 because strict mode blocks the remaining CommonJS-export seams inside `.js` files under the ESM package boundary. The previous control-regex finding in `backend/utils/csvExport.js` was remediated and its focused tests pass.
- `npm run titech:critical-gates`: contract command exits successfully but the release status remains BLOCKED and `productionApproved=false`. Open gates: `P0_RUNTIME_INSTALL`, `P0_BOOTSTRAP_HEALTH`, `P0_LEDGER_REPLAY`, `P0_PROVIDER_FAILURES`, `P0_TENANT_PERMISSIONS`, `P1_SECURITY_RECOVERY`, `P1_REGULATORY_PARTNER`, `P1_COMMERCIAL_PILOT`.
- `npm run i18n:check` is structurally green but reports `productionEligible=false`; Kiswahili, French and Arabic remain pending human review.

Raw logs for the relevant commands are stored in `logs/`.
