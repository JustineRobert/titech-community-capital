# Test Results

**Recorded run:** 4 December 2026, in the supplied archive workspace using Node 22.16.0.

## Targeted regression suite

Command executed:

```bash
node --test \
  backend/modules/ussd/tests/*.test.mjs \
  backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs \
  backend/tests/unit/groups/group-wallet-policy.test.mjs \
  backend/tests/unit/groups/group-invitation-policy.test.mjs \
  backend/tests/unit/groups/group-contribution-capability.test.mjs \
  scripts/tests/sacco-vsla-onboarding-contract.test.mjs \
  scripts/tests/offline-outbox-owner.test.mjs \
  scripts/tests/group-creation-security-contract.test.mjs \
  scripts/tests/group-details-style-contract.test.mjs \
  scripts/tests/group-list-style-contract.test.mjs \
  scripts/tests/group-management-ui-contract.test.mjs \
  scripts/official-company-contact-gate.test.mjs \
  scripts/organization-profile-gate.test.mjs
```

<summary>Recorded result: **65 tests, 65 passed, 0 failed, 0 skipped**.</summary>

The run covers:

- 10 USSD provider/menu/session contract tests.
- Offline source/readiness contracts.
- Group wallet authorization and fail-closed balance policy.
- Group invitation and membership policy.
- Group contribution capability fail-closed rule.
- SACCO/VSLA group type, UI, theme and production-approval contracts.
- 5 new offline outbox owner/validation/hash tests.
- Group-creation security and visual styling source contracts.
- Company profile/contact identity.

Raw TAP output is preserved as `TEST_RESULTS.tap` in this directory.

## Additional gates

| Gate | Recorded result |
|---|---|
| `node scripts/enterprise-gate.mjs --syntax` | PASS — 2,651 executable JS/TS-family files parsed; warning that local runtime is Node 22.16.0 versus required 24.15+ |
| `node scripts/official-theme-audit.mjs` | PASS — 87 CSS files, 0 hardcoded official palette occurrences, explicit light/dark coverage |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node scripts/official-company-contact-gate.mjs` | PASS — active tagline check passes |
| `node scripts/rbac-security-gate.mjs` | PASS |
| `node scripts/financial-static-gate.mjs` | PASS — 12 canonical financial files checked |
| `node scripts/enterprise-contract-contracts.mjs` | PASS — 11 control-plane contracts checked |
| `node scripts/titech-implementation-gate.mjs` | PASS |

## Not executed

- Root `npm run check` was attempted and stopped at its first `check:runtime` gate because Node/npm were below the repository minimum. The remaining chained checks therefore did not run.
- `npm run build` was attempted and failed because `vite` is not installed (`sh: 1: vite: not found`).
- `npm run test:ci`, clean dependency installation, ESLint, Prettier and Jest/Vitest full suites were not run.
- MongoDB-backed integration, replica-set transaction, Redis-backed session/queue, HTTP route, browser/PWA, screenshot, mobile or accessibility E2E.
- Real MTN/Airtel/telecom aggregator sandbox.
- Production provider payment, bank statement, insurer or regulatory verification.

Reason: installed environment is Node 22.16.0/npm 10.9.2, below repository engine requirements; root/frontend/backend dependencies and runtime services are absent.
