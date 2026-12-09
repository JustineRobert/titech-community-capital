# Test and command evidence — 9 December 2026

All commands below were executed against the extracted uploaded archive using Node `v22.16.0` and npm `10.9.2`, except where a command reports another prerequisite. Raw logs are stored under this directory's `logs/` folder.

## New deployment-contract tests

| Command | Result |
|---|---|
| `node --test scripts/tests/safe-install-policy.test.mjs` | PASS — 4 tests, 0 failures, 0 skipped |
| `node --test scripts/tests/deployment-contract.test.mjs` | PASS — 4 tests, 0 failures, 0 skipped |

## Existing focused unit/contract suites re-executed

| Suite | Result |
|---|---|
| Dashboard brand | PASS — 5/5 |
| Admin dashboard contract | PASS — 9/9 |
| Inclusive onboarding | PASS — 33/33 |
| BankConnect contract | PASS — 19/19 |
| Financial product rules | PASS — 5/5 |
| Financial metric display | PASS — 3/3 |
| Pilot readiness | PASS — 5/5 |
| Golden Money Path contract | PASS — 7/7 |
| Official company contacts | PASS — 1/1 |
| Organization + financial metric contracts | PASS — 4/4 |
| Zero-byte regression tests | PASS — 4/4 |

The organization/financial metric command overlaps the separately executed financial metric test; totals are reported per command and are not combined into a unique-test count. These are unit/source/contract results, not database or browser E2E proof.

## Static/source gates re-executed

| Command | Result |
|---|---|
| `node scripts/official-theme-audit.mjs` | PASS — 87 non-brand frontend CSS files and 17 dashboard theme contracts |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node scripts/official-company-contact-gate.mjs` | PASS — 378 frontend files scanned; active tagline check passes |
| `node scripts/zero-byte-regression-gate.mjs` | PASS — baseline 201; discovered 201; no new/missing exceptions |
| `node scripts/enterprise-gate.mjs --syntax` | PASS — 2,680 executable JS/TS-family files parsed; runtime warning remains |
| `node scripts/financial-static-gate.mjs` | PASS — 12 canonical financial source files checked |
| `node scripts/rbac-security-gate.mjs` | PASS — source gate |
| `node scripts/titech-implementation-gate.mjs` | PASS — source contract |
| `node scripts/titech-hosting-gate.mjs` | PASS — source/configuration contract |

## Runtime and build

| Command | Result |
|---|---|
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED — Node 22.16.0 below `>=24.15.0`; npm 10.9.2 below `>=11.0.0` |
| `npm --prefix backend run build` | PASS — backend package's current build is a runtime-independent validation message, not a transpilation step |
| `npm run build` | FAIL — backend build validation passed; frontend build then exited 127 because `vite` was not installed (`sh: 1: vite: not found`) |

The full project build is not considered passed. No dependency installation was attempted under the unsupported runtime.

## Not run / not verified

- Full backend Jest suite, frontend Vitest suite, ESLint and Prettier (dependencies absent).
- MongoDB replica-set transactions, Redis, queues, migrations, backup and restore.
- Live HTTP backend startup, browser-auth journeys or browser screenshot/visual-regression suite.
- Full institutional onboarding E2E, financial database golden path, payment callback/settlement E2E, commercial billing collection lifecycle.
- Live MTN/Airtel, bank, insurer, pension or capital partner integration.
- GitHub remote main SHA, GitHub Actions, Render logs/settings/deployed SHA, Vercel settings/deployed commit.
- External legal, regulatory, security-review, partner-contract or institutional pilot acceptance.

## Final safety-policy refinement

The hosted installer bypass is limited to `TITECH_HOSTED_BUILD=1` combined with Render's `RENDER=true` or `RENDER_SERVICE_ID` marker. Generic `CI=true` and `GITHUB_ACTIONS=true` are explicitly tested to retain the local process guard, because those environments may be self-hosted. The final safe-install policy suite is 4/4.
