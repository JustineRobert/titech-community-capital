# Test and verification results — 29 November 2026

## Passed checks

| Test / gate | Result | Evidence |
|---|---:|---|
| Native root CI preflight | 375 passed / 0 failed, 30 suite groups | `logs/root-test-ci.log` |
| MindCare policy/discovery | 10 passed / 0 failed | `logs/root-test-ci.log` (the `test:mindcare` section) |
| Billing read-only contracts | 10 passed / 0 failed | `logs/billing-read.log` |
| Navigation/group contracts | 35 passed / 0 failed | `logs/navigation-groups.log` |
| Public brand/discovery | 3 passed / 0 failed | `logs/public-brand-discovery.log` |
| Repository syntax gate | 2,638 executable JS/TS-family files parsed | `logs/repository-syntax.log` |
| Official theme audit | PASS; 84 non-brand CSS files, zero hard-coded official palette values | `logs/theme-audit.log` |
| Organization-profile gate | PASS | `logs/organization-profile-gate.log` |
| Official company contacts | PASS; 374 frontend files scanned | `logs/company-contact-gate.log` |
| RBAC security static gate | PASS | `logs/rbac-gate.log` |
| Financial static gate | PASS; 12 canonical files checked | `logs/financial-static-gate.log` |
| Critical-gate contract structure | PASS | `logs/critical-gates.log` |

**Interpretation:** The root native preflight passed 375 tests, but the root `test:ci` command is not green overall: after the 30 native suite groups, it invoked backend Jest and stopped because the Jest executable is not installed. The 375 tests are a preflight result, not a complete repository test run.

## Blocked or not verified

| Check | Result | Actual outcome |
|---|---|---|
| `npm run check:runtime` | BLOCKED | Node `v22.16.0` / npm `10.9.2`; required Node `>=24.15.0` / npm `>=11.0.0` |
| Backend Jest (`npm run test:backend:ci`) | BLOCKED | Missing `backend/node_modules/jest/bin/jest.js` |
| `npm run build:frontend` | BLOCKED | `vite: not found`; frontend dependencies are absent |
| Backend application start and health/readiness | NOT VERIFIED | No backend dependency installation and no actual runtime session |
| MongoDB/Redis integration | NOT VERIFIED | Services and runtime configuration unavailable |
| Browser E2E / screenshot / visual regression | NOT RUN | No installed Vite app or browser execution |
| Real provider sandbox/live operations | NOT VERIFIED | No provider credentials or verified provider session |
| Ledger replay / settlement / reconciliation runtime | NOT VERIFIED | No connected database and authoritative provider evidence |
| Backup restore / disaster recovery | NOT VERIFIED | No configured target or restore drill |
| Production approval | BLOCKED | Protected approval evidence missing: `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT` |

## Current critical gates

The repository critical gate lists these eight open areas:

- `P0_RUNTIME_INSTALL`
- `P0_BOOTSTRAP_HEALTH`
- `P0_LEDGER_REPLAY`
- `P0_PROVIDER_FAILURES`
- `P0_TENANT_PERMISSIONS`
- `P1_SECURITY_RECOVERY`
- `P1_REGULATORY_PARTNER`
- `P1_COMMERCIAL_PILOT`

The enterprise master gate status is `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; the report lists 23 unresolved blockers. Do not describe these gates as complete.

## Reproduction commands

Run from the repository root under the declared Node/npm version and with installed dependencies:

```bash
npm run test:ci
npm run test:navigation-groups
npm run test:mindcare
npm run test:billing-read
npm run test:navigation-groups
node scripts/tests/public-brand-discovery.test.mjs
node scripts/enterprise-gate.mjs --syntax
node scripts/official-theme-audit.mjs
node scripts/organization-profile-gate.mjs
node scripts/official-company-contact-gate.mjs
node scripts/rbac-security-gate.mjs
node scripts/financial-static-gate.mjs
npm run build:frontend
node scripts/titech-critical-gates.mjs
node scripts/production-approval-gate.mjs
```

The captured log and exit-code files are in this directory's `logs/` folder. A PASS from a source/static contract test must not be interpreted as production runtime, external integration or regulatory approval.
