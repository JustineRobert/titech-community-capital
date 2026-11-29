# TITech archive-local change discovery — 29 November 2026

## Scope

This delivery starts from the attached repository ZIP. It does not contain `.git`, so branch, commit ancestry, uncommitted worktree state and the live remote `main` branch cannot be established. No changes were pushed to GitHub.

## Step-by-step folder and file discovery

### 1. Repository root

- `package.json` — updated the `test:bankconnect` script so the new UI/API exception-queue contract test is part of the standard root CI preflight. No dependency was added or upgraded.
- `TITECH_PLATFORM_TRUTH.md` — prepended the 29 November execution snapshot, source archive hash, exact changes, verification boundary and release blockers. Older dated truth entries were retained as history.

### 2. `backend/modules/bankconnect/`

- `bankConnect.routes.js` — enhanced the existing authenticated/tenant-scoped `GET /reconciliation` route. Added bounded search, status/account/date filters, paginated results, per-status counts and currency-separated debit/credit totals. Account IDs and user filters are validated. Amount aggregation uses Decimal128 and returns decimal strings. The route continues to return `matchingEnabled=false` and `postingEnabled=false`.
- `reconciliationQueue.mjs` — new pure helper for strict query construction. It requires tenant context, restricts state to unresolved statuses, escapes literal search text, limits search length, validates calendar dates and rejects inverted ranges.
- `tests/reconciliationQueue.test.mjs` — new unit tests for tenant scoping, status allow-list, literal search, bounded query input and date behavior.

### 3. `frontend/src/pages/bankconnect/`

- `BankConnectPage.jsx` — separated queue loading from the overview request; added server-side queue query state, KPI summaries, status/account/date/search filters, server pagination and a read-only source-record review dialog. The dialog expressly discloses that no match or posting is performed. Minor-unit formatting uses `BigInt` to avoid float formatting loss.
- `BankConnectPage.css` — added responsive queue, filter, table, pagination and review-dialog styling using existing TITech official theme and semantic state tokens. Existing BankConnect state styles were also changed to use semantic theme tokens for consistent light/dark presentation.

### 4. `scripts/tests/`

- `bankconnect-exception-queue-contract.test.mjs` — new source-level contract tests covering visible filters, backend-derived summaries/pagination, read-only safety boundary and theme-token usage.

### 5. `reports/` — refreshed diagnostic outputs

The following existing JSON report files were rewritten by the verification commands in this run. They are included in the hash manifest; they are generated gate snapshots, not new platform features:

- `reports/evidence/golden-money-path-proof.json`
- `reports/official-company-contact-gate.json`
- `reports/official-theme-audit.json`
- `reports/rbac-security-gate.json`
- `reports/runtime-import-audit.json`
- `reports/titech-enterprise-master-gate.json`
- `reports/titech-hosting-gate.json`
- `reports/titech-implementation-gate-2026-10-02.json`

### 6. `docs/evidence/2026-11-29-bankconnect-exception-queue-enhancement/`

- `EXECUTION_REPORT.md` — current implementation, product status, test results, blockers and final verdict.
- `CHANGE_DISCOVERY.md` — this file.
- `FILE_CHANGE_MANIFEST.csv` — original/final SHA-256 file inventory (the manifest does not hash itself).
- `logs/*.log` — raw command logs for focused tests, broader tests, syntax/theme/identity/financial/RBAC/hosting/runtime/build/approval gates.

## Change totals

- Existing files modified: 13 (5 source/config/platform-truth files plus 8 refreshed JSON diagnostic reports).
- New implementation/test files: 3 (filter helper, helper tests, frontend contract test).
- New evidence/document/log files: 20 (execution report, change discovery, test results, manifest and 16 command logs).
- Total changed or added files in the delivered archive: 36.
- Files deleted: 0.
- Files relocated: 0.
- Refreshed diagnostic JSON reports: 8 (listed above and SHA-256 tracked).
- Database migrations: 0.
- New dependencies: 0.
- Parallel authentication/ledger/dashboard authorities: 0.

## What was verified

The focused BankConnect tests pass 19/19 and MindCare tests pass 10/10. The root Node-native CI preflight passes 375/375 tests across 30 suites before stopping at the missing backend Jest dependency. Syntax, official theme, organization, company-contact, financial-static, RBAC, implementation and hosting gates pass.

## What was not verified

No dependency-backed build, backend Jest, frontend Vitest, browser E2E, MongoDB/Redis runtime, provider sandbox/live connection, settlement, security penetration test, backup restore, live pilot, production deployment or external regulatory/partner approval was established.
