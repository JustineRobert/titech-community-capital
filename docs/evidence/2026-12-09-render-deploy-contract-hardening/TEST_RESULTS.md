# Test results — 9 December 2026

| Command | Outcome | Result |
|---|---|---|
| `node scripts/render-deploy-contract-gate.mjs` | PASS | 32 repository deployment-contract checks |
| `node --test scripts/tests/render-deploy-contract-gate.test.mjs scripts/tests/deployment-contract.test.mjs scripts/tests/safe-install-policy.test.mjs` | PASS | 14/14 tests, 0 failures, 0 skipped |
| `npm run check:render-deploy-contract` | PASS | 32/32 static checks (rerun through the package script) |
| `npm run test:render-deploy-contract` | PASS | 6/6 tests (overlaps the 14-test focused command above; not additive) |
| `node --test backend/modules/faith-community-giving/faithGiving.policy.test.js` | PASS | 18/18 |
| `node --test backend/modules/faith-community-giving/faithGiving.public.routes.test.js` | PASS | 4/4; includes `retryable:false` assertion |
| `node --test scripts/tests/faith-giving-donations-contract.test.mjs` | PASS | 4/4 |
| `npm run test:faith-giving` | PASS | 18/18 policy tests (rerun of the focused suite; not additive) |
| `npm run test:faith-giving-donations` | PASS | 4/4 UI contract tests (rerun of the focused suite; not additive) |
| `npm run test:company-contacts` | PASS | 1/1 official-identity regression test |
| `node scripts/official-theme-audit.mjs` | PASS | 87 CSS files, 17 dashboard theme contracts, 9 official palette values |
| `node scripts/organization-profile-gate.mjs` | PASS | Organization profile contract |
| `node scripts/official-company-contact-gate.mjs` | PASS | 378 frontend source/config files scanned |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | 201/201 historical empty paths accounted for; no new unreviewed zero-byte files |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial files |
| `node scripts/rbac-security-gate.mjs` | PASS | Source gate |
| `node scripts/titech-implementation-gate.mjs` | PASS | Source/architecture gate |
| `node scripts/titech-hosting-gate.mjs` | PASS | Hosting/theme source contract |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,682 executable JS/TS-family files parsed |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED | Node 22.16.0/npm 10.9.2 below required versions |
| `npm run check` | BLOCKED | Stops at supported-runtime gate |
| `npm run test:ci` | BLOCKED | 38 TAP summary blocks completed with zero failures and zero skips; stops when backend Jest executable is absent |
| `npm run build` after this increment | BLOCKED/FAIL | Backend ESM build check cannot import absent `pino`; Vite is also absent |
| `npm ci` root/backend/frontend | NOT RUN | Unsupported runtime; no dependency installation attempted |
| MongoDB/Redis integration | NOT RUN | Infrastructure not available |
| Browser E2E | NOT RUN | Frontend/browser test dependencies unavailable |
| Render deploy/live HTTP | NOT VERIFIED | No Render access; DNS/network unavailable from execution container |

The 38 TAP output blocks are reported as individual test-run summaries. Their counts must not be added to focused tests as unique coverage because suites overlap.
