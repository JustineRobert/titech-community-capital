# Test execution results — 15 December 2026

## Passing executed checks

| Command / scope | Result | Notes |
|---|---:|---|
| `npm run test:chat:readiness` | 7/7 | New availability policy plus existing Chat production-gate contract tests. |
| `node --test backend/tests/unit/groups/*.test.mjs backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs backend/tests/unit/inclusive-onboarding/*.test.mjs` | 73/73 | Group policy, government-programme policy and inclusive-onboarding policy/transaction contract tests. |
| Navigation, Navbar, route, Platform Home and Dashboard contracts | 19/19 | Existing repository navigation/discovery contract tests. |
| `node scripts/official-theme-audit.mjs` | PASS | 88 CSS files, 17 dashboard theme contracts, no official palette literals in scanned CSS. |
| `node scripts/official-company-contact-gate.mjs` | 9 checks PASS | Official identity, contact channels, source-of-truth and tagline checks. |
| `node scripts/organization-profile-gate.mjs` | 14 checks PASS | Organization identity/profile checks. |
| `node scripts/financial-static-gate.mjs` | PASS | 12 canonical financial source files checked; not runtime ledger proof. |
| `node scripts/rbac-security-gate.mjs` | PASS | Static/policy gate; not live API adversarial proof. |
| `node scripts/zero-byte-regression-gate.mjs` | PASS | 201 baseline entries and current files; no newly unreviewed empty file; existing 189 owner/Git-history review items remain. |
| `node scripts/enterprise-gate.mjs --syntax` | PASS | 2,705 executable JS/TS-family files parsed. A runtime-version warning is emitted. |

## Blocking results

| Gate | Result | Explanation |
|---|---|---|
| `node scripts/chat-production-gate.mjs` | **BLOCKED** (12 PASS / 2 BLOCKED) | Redis Socket.IO adapter absent; authenticated two-user Playwright evidence absent. Nonzero exit is correct. |
| `node scripts/titech-supported-runtime-gate.mjs` | **BLOCKED** | Node 22.16.0 / npm 10.9.2, below Node >=24.15.0 / npm >=11. |

## Not executed / not verified

- No dependency installation, Vite build, backend dependency-backed build or full Jest/Vitest/Playwright suite.
- No live MongoDB replica set, Redis pub/sub adapter, two-process test or persisted browser test.
- No full two-tenant HTTP/socket security scenario.
- No full app launch or viewport/visual/browser accessibility review.
- No Vercel/Render deployment verification or deployed SHA.
- No production payment/provider/bank/insurer/gov programme activity.

The `logs/` directory contains the native test and static-gate outputs captured for this run. The generated JSON reports under the repository's `reports/` directory are also retained. Static source checks are not relabelled as runtime or browser evidence.
