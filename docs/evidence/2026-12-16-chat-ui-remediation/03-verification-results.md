# 03 — Verification results

## Passed

The repository-level `npm run test:ci` reached the backend Jest stage after completing **532 TAP tests across 39 TAP blocks: 532 passed, 0 failed, 0 skipped**. It then stopped because `backend/node_modules/jest/bin/jest.js` is absent. Backend Jest and the subsequent frontend CI stages did not run. This is a substantial passing source-contract/unit-test subset, not a full CI pass.


| Check | Result | Evidence |
|---|---:|---|
| `node --test scripts/chat-production-gate.test.mjs backend/modules/chat/chatAvailability.test.js scripts/tests/chat-active-page-theme-contract.test.mjs` | 13/13 PASS | Focused server availability, readiness and active JSX/CSS contracts |
| `node scripts/official-theme-audit.mjs` | PASS | 25 checks; 96 CSS files; zero hard-coded official palette occurrences; 17 dashboard theme contracts |
| `node scripts/organization-profile-gate.mjs` | PASS | 14 checks; product/org identity, ERN and contact wiring, production approval remains disabled |
| `node --test scripts/official-company-contact-gate.test.mjs` | 1/1 PASS | Official company identity/contact contract |
| `node --test scripts/tests/deployment-contract.test.mjs scripts/tests/render-deploy-contract-gate.test.mjs` | 10/10 PASS | Root production start/build shape, runtime pin consistency and Render config contract |

## Blocked / failed

| Check | Actual result | Interpretation |
|---|---|---|
| `node scripts/chat-production-gate.mjs` | BLOCKED; 17 checks PASS, 2 BLOCKED | Redis Socket.IO adapter/distributed delivery is absent; no executed authenticated two-user Playwright evidence is available. `productionApproved=false`. |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED | Environment Node `22.16.0`, npm `10.9.2`; repo contract requires Node `>=24.15.0`, npm `>=11.0.0`. |
| `npm run build` | Exit 1 | Backend ESM bootstrap import fails because dependency `pino` is absent from this no-node_modules archive environment. |
| `npm run build:frontend` | Exit 127 | `vite: not found`; frontend dependencies are not installed. |

## Not executed / not proven

No database, Redis, HTTP service, or browser application was launched for this change. No authenticated UI test, actual responsive screenshot test, two-tenant adversarial test, WebSocket delivery test, real account/ledger/reconciliation test, provider test, backup/restore test or production deployment was executed. Source-level CSS selector coverage is not a substitute for browser visual verification.

## Overall status

The requested source-level Chat UI mismatch is corrected and covered by tests. The wider platform remains partially implemented and is **not** enterprise production approved. Keep `productionApproved=false` until the platform's independent technical and external approval gates pass.


## Captured command output

The `raw/` subdirectory contains the actual outputs from the final verification pass: focused TAP tests, the full CI attempt, Chat gate JSON, official theme audit JSON, organization profile JSON, contact/deployment TAP tests, runtime preflight and both build attempts. `exit-codes.txt` records the process exit code for each command.
