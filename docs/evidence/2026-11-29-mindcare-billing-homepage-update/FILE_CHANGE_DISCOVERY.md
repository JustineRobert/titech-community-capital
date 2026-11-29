# File and folder change discovery — 29 November 2026

## 1. Baseline and comparison method

- Original input: `titech-community-capital-main.zip`.
- Original ZIP SHA-256: `d74b7b03a057762103693b0ed5bb41c9d4a266e3190974ce12b5496901061e53`.
- Original archive files: 4,258 regular files.
- Comparison: every original ZIP file was compared by normalized relative path and SHA-256 against the extracted working tree. Paths were normalized by removing the archive's top-level `titech-community-capital-main/` prefix.
- No original file was missing or deleted.
- No file was relocated.
- The archive contains no `.git` directory, so there is no reliable Git diff, branch/commit identification or proof of upstream synchronization.

## 2. Final change totals

| Classification | Count | Meaning |
|---|---:|---|
| Existing files modified | 12 | Four direct page/test edits, six generated gate reports, and two dated status-document addenda |
| New files added | 36 | Four execution/readiness reports, 30 command logs/exit records, this discovery document and the manifest CSV |
| Original files deleted | 0 | None |
| Original files relocated | 0 | None |
| Original files unchanged | 4,246 | Existing archive paths retained byte-for-byte |
| Final regular-file count | 4,294 | Original 4,258 plus 36 evidence files |

The exact hash records are in `FILE_CHANGE_MANIFEST.csv`. The manifest includes hashes for every changed or added file except the manifest itself (a file cannot contain its own stable final SHA-256). The original and final archive hashes are recorded in the top-level execution report and handover message.

## 3. Step-by-step folders and files changed

### Step 1 — Public landing page implementation

**Folder:** `frontend/src/pages/public/`

- `InstitutionalPublicPages.jsx` — updated the existing `HomePage` to consume `TITECH_BRAND` and `BrandLogo`; improved hero, product discovery, workflow, institutional segments, operating principles and safety/availability disclosures. Existing public route targets remain in use.
- `InstitutionalPublicPages.css` — added matching page styles using existing semantic theme tokens, improved responsive/dark-mode treatment and corrected a malformed/duplicated responsive CSS section.

**Important:** the public partnership opportunity is an enquiry category within the existing contact form. This change does not create a separate partner approval portal or automatically approve a submitted partner.

### Step 2 — Source-contract tests for public page and navigation

**Folder:** `scripts/tests/`

- `public-brand-discovery.test.mjs` — added checks for canonical brand-profile use, official circular logo, company/ERN display, product catalogue, evidence-led positioning, approved semantic theme tokens and responsive/reduced-motion styling.
- `navigation-registry-contract.test.mjs` — changed the former brittle literal-tagline assertion to verify the page consumes `TITECH_BRAND.tagline` and the official brand logo.

### Step 3 — Generated verification report refresh

**Folder:** `reports/` (one nested file under `reports/evidence/`)

These six existing JSON reports were regenerated/refreshed by executing repository gates. They are output artifacts, not six additional hand-written feature implementations:

- `reports/evidence/golden-money-path-proof.json`
- `reports/official-company-contact-gate.json`
- `reports/official-theme-audit.json`
- `reports/rbac-security-gate.json`
- `reports/runtime-import-audit.json`
- `reports/titech-enterprise-master-gate.json`

### Step 4 — Existing platform status documents updated without deleting history

- `TITech_EXECUTION_REPORT.md` — appended a new dated execution update after the historical 23 November report.
- `docs/TITECH_PLATFORM_TRUTH.md` — appended the 29 November product-truth and verification delta; earlier entries were not overwritten.

### Step 5 — New dated evidence package

**Folder:** `docs/evidence/2026-11-29-mindcare-billing-homepage-update/`

New human-readable reports:

- `EXECUTION_REPORT.md`
- `TEST_RESULTS.md`
- `RELEASE_READINESS.md`
- `PLATFORM_PROGRESS.md`
- `FILE_CHANGE_DISCOVERY.md` (this document)
- `FILE_CHANGE_MANIFEST.csv`

New logs and exit-code records under `logs/` (30 files):

```text
billing-read.exit
billing-read.log
navigation-groups.exit
navigation-groups.log
company-contact-gate.exit
company-contact-gate.log
critical-gates.exit
critical-gates.log
enterprise-master-gate.exit
enterprise-master-gate.log
financial-static-gate.exit
financial-static-gate.log
frontend-build.exit
frontend-build.log
organization-profile-gate.exit
organization-profile-gate.log
production-approval-gate.exit
production-approval-gate.log
public-brand-discovery.exit
public-brand-discovery.log
rbac-gate.exit
rbac-gate.log
repository-syntax.exit
repository-syntax.log
root-test-ci.exit
root-test-ci.log
runtime-gate.exit
runtime-gate.log
theme-audit.exit
theme-audit.log
```

## 4. File-by-file change classification

| File path | Action | Change type |
|---|---|---|
| `frontend/src/pages/public/InstitutionalPublicPages.jsx` | MODIFIED | Landing page and canonical brand/profile integration |
| `frontend/src/pages/public/InstitutionalPublicPages.css` | MODIFIED | Responsive layout and semantic theme styling; CSS cleanup |
| `scripts/tests/public-brand-discovery.test.mjs` | MODIFIED | Public page/brand contract assertions |
| `scripts/tests/navigation-registry-contract.test.mjs` | MODIFIED | Canonical brand-profile contract assertion |
| `reports/evidence/golden-money-path-proof.json` | MODIFIED | Generated gate evidence refreshed |
| `reports/official-company-contact-gate.json` | MODIFIED | Generated gate evidence refreshed |
| `reports/official-theme-audit.json` | MODIFIED | Generated gate evidence refreshed |
| `reports/rbac-security-gate.json` | MODIFIED | Generated gate evidence refreshed |
| `reports/runtime-import-audit.json` | MODIFIED | Generated gate evidence refreshed |
| `reports/titech-enterprise-master-gate.json` | MODIFIED | Generated gate evidence refreshed |
| `TITech_EXECUTION_REPORT.md` | MODIFIED | Dated historical-preserving execution addendum |
| `docs/TITECH_PLATFORM_TRUTH.md` | MODIFIED | Dated platform-truth addendum |

All 36 new evidence files are enumerated in the CSV manifest. No backend clinical, commercial billing, payment, ledger, authentication or database source file was changed in this increment.

## 5. How to inspect the delivered package

From the repository root:

1. Open `TITech_EXECUTION_REPORT.md` for the chronological root execution history.
2. Open `docs/TITECH_PLATFORM_TRUTH.md` for the dated current platform truth.
3. Open `docs/evidence/2026-11-29-mindcare-billing-homepage-update/EXECUTION_REPORT.md` for the scope and result of this increment.
4. Open `PLATFORM_PROGRESS.md` for per-product implementation status and next gates.
5. Open `TEST_RESULTS.md` and `logs/` for the captured command outcomes.
6. Open `RELEASE_READINESS.md` for all blockers and the unchanged production decision.
7. Open `FILE_CHANGE_MANIFEST.csv` to compare before/after SHA-256 values for every changed existing file and final SHA-256 values for every new evidence file.

## 6. Integrity and delivery constraints

The final ZIP is a source artifact. It is not a Git repository clone, a production database backup or a deployment. It does not contain verified production credentials. Do not run live payment or clinical services from it without completing their release gates.
