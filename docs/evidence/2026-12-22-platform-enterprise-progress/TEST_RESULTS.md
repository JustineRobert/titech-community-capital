# Test results — 22 December 2026

## Runtime

Node.js `v22.16.0`; npm `10.9.2`. Required by repository: Node `>=24.15.0`, npm `>=11.0.0`. This mismatch blocks clean installation and dependency-backed CI/build acceptance.

## Root CI chain

Command: `npm run test:ci`  
Exit code: `1`  
Observed before block: **575 TAP tests passed, 0 failed, 0 skipped across 45 TAP summaries**. These are existing serial source/unit/contract suites in the chain; counts are not added to separately re-run focused subsets because that would double-count overlapping tests.

The chain stopped when backend Jest was invoked and `backend/node_modules/jest/bin/jest.js` was absent (`MODULE_NOT_FOUND`). Frontend Vitest, later chat readiness and human-review commands in the chain were not reached by this full CI invocation.

## Focused regression batch

Command groups executed individually and recorded in `/mnt/data/work/execution-logs/focused-tests.log` (container execution log, not shipped as source evidence). All 17 commands returned exit code 0: i18n native, Uganda locale catalogue, MindCare, UbuntuFloat, inclusive onboarding, USSD, offline outbox owner, organization profile, company contacts, FraudLog encryption, logging diagnostics, Chat readiness contract, navigation groups, dashboard brand, admin dashboard contract, pilot readiness and zero-byte test. Aggregated result: **202 TAP tests passed** across the focused group. This is a subset-oriented run, not an additive count to root `test:ci`.

Supplementary run: locale/operating-journey/Platform Home suite **44/44 PASS**. SACCO/VSLA onboarding contract suite **6/6 PASS**. USSD provider/menu suite **10/10 PASS**. Offline outbox owner suite **10/10 PASS** (overlaps the focused batch).

## Static and policy gates

| Command | Result | Interpretation |
|---|---|---|
| `node scripts/i18n-validation.mjs` | PASS, 41 checks | Structural parity only; not translation approval |
| `node scripts/i18n-production-gate.mjs` | BLOCKED_HUMAN_REVIEW | Translation, legal/domain approvals, RTL and browser evidence missing |
| `node scripts/official-theme-audit.mjs` | PASS | 9-colour theme, 97 CSS files and 17 dashboard/panel/focus contracts |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial source files; not DB/settlement proof |
| `node scripts/rbac-security-gate.mjs` | PASS | Static authorization contracts; not adversarial live DB proof |
| `node scripts/official-company-contact-gate.mjs` | PASS | Canonical organization/contact presentation and active tagline checked |
| `node scripts/render-deploy-contract-gate.mjs` | PASS | Static hosting contract; not live host/deployment verification |
| `node scripts/ussd-contract-gate.mjs` | PASS | Callback/adapter/flag fail-closed contract |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | No unreviewed additions against recorded zero-byte baseline; 201 zero-byte files remain classified |
| `node scripts/titech-implementation-gate.mjs` | PASS | Canonical bootstrap bridge, compatibility contract and official theme present |
| `npm run release:gate` | PASS with WARN | Runtime mismatch and 207 local-import debt warnings remain |
| `node scripts/titech-enterprise-master-gate.mjs` | exit 0 with blocked statuses in report | Master gate reports production approval blocked, rollback and private-document integration not verified |
| `node scripts/production-approval-gate.mjs` | BLOCKED | Protected approval evidence missing: approval value, reference and expiry |
| `node scripts/enterprise-remediation-gate.mjs --all` | FAIL/WARN | Legacy root files and 201 zero-byte source entries require ownership/call-graph review |

## Build and dependency results

| Command | Exit | Observed reason |
|---|---:|---|
| `npm --prefix backend run build` | 1 | Backend ESM bootstrap cannot resolve installed `pino`; no backend `node_modules` |
| `npm --prefix frontend run build` | 127 | `vite: not found`; no frontend `node_modules` |
| `npm run build` | 1 | Stops at backend missing installed `pino` |
| clean `npm ci` | NOT RUN | Current Node/npm do not meet strict runtime contract |

`pino` and `vite` are declared in manifests and their lockfiles; dependency absence is not fixed by editing declarations.

## Test classification and limits

- Passed: source/static gates, Node-native unit and contract suites.
- Not run: Jest backend suites, Vitest frontend suites, Playwright authenticated browser E2E, replica-set database integration, Redis multi-instance testing, provider sandbox/UAT, production smoke test.
- Blocked: supported runtime installation/build, i18n human approval, Chat production gate and production approval.
- No test above is described as proof of live payment settlement or production behavior.
