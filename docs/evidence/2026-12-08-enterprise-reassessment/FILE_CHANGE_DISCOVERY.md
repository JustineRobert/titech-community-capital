# File and folder change discovery

**Comparison base:** uploaded 8 December 2026 archive, SHA-256 `a210c3eb3d1b58d8cb1ea0987a3c7ccf888ab5946d16cf9b8edb3a32fdb7d33a`.  
**Method:** compare every current file byte-for-byte with the corresponding ZIP entry, then list modified, new and missing paths. There are no missing original paths in the final worktree. Root-level transient `reports/` output was excluded from the package; reproducibility logs were retained under this evidence folder.

## Step-by-step discovery method

1. Start with the ZIP root and confirm the project directory is `titech-community-capital-main`.
2. Record the archive SHA-256 and enumerate its 4,368 file entries.
3. Confirm there is no `.git` directory; do not infer branch or commit information.
4. Extract to an isolated work directory; do not run `git reset`, `git clean`, force-push or deploy.
5. Scan all source directories for zero-byte files and reconcile the 206 paths against the historical inventory CSV.
6. Trace references for the empty paths before making any disposition. Keep uncertain runtime modules/tests empty until their implementation/history can be inspected.
7. Make the documented fixes and additions listed below.
8. Re-run the zero-byte scan and all available source gates.
9. Compare current path and SHA-256 against the uploaded ZIP; export `CHANGED_FILES_MANIFEST.csv`.
10. Validate the final ZIP with an archive integrity check.

## Modified existing files (10)

| Path | Change | Reason |
|---|---|---|
| `README.md` | Added 8 Dec reassessment note and evidence link | Record current evidence without deleting historical platform notes |
| `TITECH_PLATFORM_TRUTH.md` | Added current source-truth/release note | Make current state and blockers explicit |
| `docs/06-security-compliance/KYC_AML.md` | Rewrote incomplete/misleading guidance | Clarify evidence-based, proportionate KYC/AML and avoid unsupported compliance-ready claim |
| `docs/onboarding/kyc-requirements.md` | Filled formerly empty file | Operational checklist based on current repository contracts |
| `docs/onboarding/pilot-plan.md` | Filled formerly empty file | Staged pilot controls, scope, stop/go evidence |
| `docs/onboarding/pricing-model.md` | Filled formerly empty file | Pricing governance; no invented approved prices; separates SaaS billing from member money |
| `docs/onboarding/sacco-checklist.md` | Filled formerly empty file | Institutional/SACCO onboarding readiness checklist |
| `docs/retry/policies.md` | Filled formerly empty file | Safe retry, idempotency, UNKNOWN outcomes and no duplicate posting |
| `package.json` | Added `audit:zero-byte-remediation` script | Make the inventory generator directly runnable from repository root |
| `scripts/zero-byte-remediation-inventory.mjs` | Added historical inventory fallback and explicit dispositions | Make the scan repeatable without missing generated/ignored CSV and preserve uncertain files |

## New files

### Test

- `scripts/zero-byte-remediation-inventory.test.mjs` — regression test for the historical inventory fallback and path dispositions.

### Repository inventory

- `docs/REPOSITORY_TRUTH_INVENTORY_2026-12-08.md` — corrected snapshot facts and limitations.

### Master-gate summary

- `docs/evidence/2026-12-08-master-gate-summary.md` — source-generated summary retained as evidence.

### Zero-byte remediation

- `docs/evidence/2026-12-08-enterprise-reassessment/ZERO_BYTE_FILE_INVENTORY.csv`
- `docs/evidence/2026-12-08-enterprise-reassessment/ZERO_BYTE_INVENTORY_SUMMARY.json`

### Test and gate logs

All execution logs are under `docs/evidence/2026-12-08-enterprise-reassessment/logs/`. The authoritative filename list is included in `CHANGED_FILES_MANIFEST.csv`. Logs include individual focused suites and the gates for branding, organization/contact, financial static rules, RBAC, syntax, runtime imports, repository completeness, master readiness, runtime, Vite, Jest, Vitest, production approval and root CI.

## Deliberately unchanged

- Authentication and refresh-token runtime implementation.
- Tenant and RBAC runtime authorities.
- Redis namespace and session lifecycle.
- Payment provider adapters, settlement verification and canonical ledger posting.
- Financial transactions, reconciliation state machines and audit history.
- Frontend theme source files and dashboard layouts; audit already passed.
- Existing BankConnect/PensionConnect and insurance modules; no unsupported partner integration was added.
- The 189 uncertain zero-byte code/test/fixture paths, all retained pending Git history and owner review.

No original archive paths were removed. No production configuration or user financial data was modified.

## Reproducing the discovery

From the repository root:

```bash
npm run audit:zero-byte-remediation
node --test scripts/zero-byte-remediation-inventory.test.mjs
```

For an independently verifiable comparison, compute SHA-256 for each path in the original ZIP and current source tree and compare against `CHANGED_FILES_MANIFEST.csv`. The manifest excludes itself to avoid a self-referential digest; all other evidence files present before its creation are included.
