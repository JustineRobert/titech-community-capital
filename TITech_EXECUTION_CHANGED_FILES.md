# 14 December 2026 — TITechChat JSX remediation changed-file discovery

Compared the updated worktree to a fresh extraction of the uploaded archive by per-file SHA-256. This is an archive-to-worktree delta, **not** a Git diff; the ZIP contains no `.git` directory.

**Application source:**
- `frontend/src/pages/TITechChat.js` → `frontend/src/pages/TITechChat.jsx` (rename; JSX component preserved and file-header comment corrected).
- `frontend/src/routes/AppRoutes.jsx` (canonical lazy import now explicitly targets `../pages/TITechChat.jsx`).
- `scripts/chat-production-gate.mjs` (new check requires the page and explicit `.jsx` import).
- `scripts/chat-production-gate.test.mjs` (positive and negative `.jsx` extension regression tests).

**Project truth and evidence:**
- `README.md`, `TITECH_PLATFORM_TRUTH.md`, `TITECH_IMPLEMENTATION_INVENTORY.md`, and `TITech_EXECUTION_REPORT.md` (current status overlay added; historical entries retained).
- `docs/evidence/2026-12-14-titechchat-jsx-remediation/` (baseline, execution report, step-by-step discovery, file manifest, logs and release decision evidence).

**Archive-to-worktree delta:** 8 modified files, 35 added files (including evidence and gate-output files), and 1 deleted source path (the `.js` file renamed to `.jsx`). The detailed manifest compares the final tree with a clean archive extraction.

**No financial, authentication, tenancy, payment, ledger, reconciliation, feature-flag or theme authority was changed.** No unrelated application file was removed. See `docs/evidence/2026-12-14-titechchat-jsx-remediation/CHANGED_FILES.md` for hashes and all added evidence paths.

---

# 14 December 2026 — archive-local changed-file discovery

Compared the updated worktree to a fresh extraction of the user-supplied ZIP by per-file SHA-256. This is not a Git diff because the archive has no `.git` metadata.

**Modified existing application/build-contract files (8):**
- `backend/modules/government-programmes/governmentProgramme.routes.js` — read-only discovery routes separated from operational mutations.
- `backend/modules/government-programmes/governmentProgramme.controller.js` — server-owned discovery/operations capability state.
- `backend/routes/savings-read.routes.js` — tenant-scoped, permissioned transaction CSV export.
- `frontend/src/pages/Transactions.jsx` — sends active export filters.
- `frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx` — authentic read-only discovery remains visible while operations are disabled.
- `package.json` — focused transaction-export test script.
- `scripts/government-programme-contract-gate.mjs` — discovery/operations separation checks.
- `scripts/tests/government-programme-discovery-contract.test.mjs` — regression coverage.

**Modified root project documents (4):** `README.md`, `TITECH_PLATFORM_TRUTH.md`, `TITech_EXECUTION_REPORT.md`, `TITech_EXECUTION_CHANGED_FILES.md`.

**Added application/test files (3):**
- `backend/utils/csvExport.js` — bounded CSV serialization and spreadsheet formula-prefix neutralization.
- `backend/tests/unit/utils/csvExport.test.mjs` — serializer regression tests.
- `scripts/tests/transaction-export-contract.test.mjs` — route and frontend export contract tests.

**Added generated gate reports (6):** `reports/official-company-contact-gate.json`, `reports/official-theme-audit.json`, `reports/rbac-security-gate.json`, `reports/security-static-gate.json`, `reports/titech-hosting-gate.json`, `reports/titech-implementation-gate-2026-10-02.json`.

**Added dated evidence bundle:** 33 files under `docs/evidence/2026-12-14-owner-directed-remediation/`.

**Deleted:** none. The 201 zero-byte baseline paths are unchanged. Final counts: 12 modified existing files, 42 added files (9 outside evidence + 33 evidence), 0 removed. The detailed hash-derived inventory and machine-readable manifest are in `docs/evidence/2026-12-14-owner-directed-remediation/CHANGED_FILES.md` and `changed-files.json`.

---



# 10 December 2026 — archive-local verification refresh

This revalidation added the new evidence bundle at `docs/evidence/2026-12-10-enterprise-e2e-verification-refresh/`, refreshed machine reports emitted by the checks, and restored the exact U+202F seal-image filename after archive extraction. No application business-logic files were changed in this increment because the requested official tagline, nine-colour light/dark theme contract and LinkedIn footer link were already present and passed their source gates. See `CHANGED_FILES_DISCOVERY.md` in the evidence folder for the stepwise inventory.

---

# 9 December 2026 — Render deployment-contract hardening (latest archive-local increment)

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The newly supplied archive SHA-256 is `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`; ZIP comment `334edb8b793333e9825587843e718f26b512b641` is metadata only, not a verified Git SHA. The archive contains no `.git` metadata. This increment replaced the backend's echo-only build with `check:bootstrap`, added the 31-check Render deployment contract gate and six negative/positive tests, made disabled Faith Giving responses `retryable:false`, aligned README runtime prerequisites and restored the exact Unicode seal-image path. Focused deployment tests pass 14/14; Faith Giving suites pass 18/18, 4/4 and 4/4. Theme/identity/contact, financial static, RBAC, syntax, hosting and zero-byte gates pass. `npm run check` is blocked by Node 22.16.0/npm 10.9.2; the strengthened build detects absent backend `pino`; `npm run test:ci` stops at missing backend Jest after 38 passing TAP summary blocks. Full build, database/Redis, browser E2E, live Render and financial provider tests remain unverified. The historical Render status-127 root cause is not confirmed without the complete Render log/settings. **Release remains NOT READY; `productionApproved=false`.** Exact evidence: [`docs/evidence/2026-12-09-render-deploy-contract-hardening/`](docs/evidence/2026-12-09-render-deploy-contract-hardening/).

---

# 4 December 2026 — current archive-local change overlay

The exact source delta for this execution is recorded in `docs/evidence/2026-12-04-integrated-enterprise-remediation/FILE_CHANGE_MANIFEST.csv` and the step-by-step discovery map. The only application-service change is `backend/modules/refugee-partners/refugeePartner.service.js`, which now binds partner profile mutation and audit append into a single MongoDB transaction. A new test file verifies the transaction contract. The new `docs/integrations/pensionconnect/ZAMARA_INTEGRATION_SPEC.md` records public partner discovery and explicitly unconfirmed API/authorization requirements. Dated execution, scope, test and release evidence was added under `docs/evidence/2026-12-04-integrated-enterprise-remediation/`. No application file was intentionally deleted; no auth/ledger/tenant/payment authority, brand asset or feature flag was replaced or enabled.

---

---

# 30 November 2026 — current change overlay

The latest archive-to-worktree delta is documented in `docs/administration/ADMINISTRATION_CHANGED_FILES.md`, `docs/agriculture/AGRICULTURE_CHANGED_FILES.md` and `docs/evidence/2026-11-30-admin-platform-agriculture-remediation/CHANGED_FILES.md`. No original source file was deleted or renamed. The current increment adds the Platform Home page/stylesheet and two test files; modifies AppRoutes, navigation registry, Agriculture service/controller/dashboard/CSS, root package scripts and navigation contract; adds factual documentation/evidence; and retains official circular logo, nine-colour palette, light/dark theme, JWT/refresh-cookie, RBAC, tenant, audit and canonical financial architecture.

---

# TITech Community Capital — changed-file discovery

> **Additional 23 November 2026 re-execution:** This document's earlier BankConnect/dashboard change discovery is preserved as a historical snapshot. A subsequent run added/changed migration/index ESM tools, syntax/transport verification, safe installation, tests and evidence. The exact latest archive-to-worktree delta is separately recorded in [`docs/evidence/2026-11-23-enterprise-e2e-remediation/reexecution-2026-11-23-1624-UGT/CHANGED_FILES.md`](docs/evidence/2026-11-23-enterprise-e2e-remediation/reexecution-2026-11-23-1624-UGT/CHANGED_FILES.md). The latest focused suite passed 29/29; runtime/install/audit/live database/E2E/deployment/approval remain blocked as detailed there.

Compared the unpacked working tree against the uploaded ZIP file contents. The exact delta at report generation is listed below. No unrelated existing financial engine or auth subsystem was deleted.

## New files

### Backend — BankConnect

- `backend/modules/bankconnect/bankInstitutionRegistry.mjs` — five bank metadata profiles and explicit non-approved connector capability states.
- `backend/modules/bankconnect/statementParser.mjs` — constrained CSV/XLSX/MT940/CAMT parsers, amount/date/currency validation and archive/XML protections.
- `backend/modules/bankconnect/evidenceCrypto.mjs` — fail-closed AES-256-GCM evidence encryption/decryption and configuration check.
- `backend/modules/bankconnect/models/bankConnect.models.js` — tenant-scoped account, consent, import and bank-transaction evidence models/indexes.
- `backend/modules/bankconnect/bankConnect.routes.js` — protected bank metadata/account/consent/import/evidence/audit/report API routes; payment instruction endpoint remains locked.
- `backend/modules/bankconnect/tests/statementParser.test.mjs` — parser, currency, file-security, encryption and bank-approval-state unit tests.

### Frontend

- `frontend/src/pages/bankconnect/BankConnectPage.jsx` — integrated BankConnect workspace (overview, institutions, accounts, consent, imports, bank transactions, evidence queue, health).
- `frontend/src/pages/bankconnect/BankConnectPage.css` — responsive styling using the official TITech semantic theme tokens.
- `frontend/src/pages/groupDashboardPresentation.mjs` — group membership/type/schedule presentation helpers.
- `frontend/src/pages/groupDashboardPresentation.test.mjs` — focused tests for group-card values and unavailable states.

### Documentation and audit output

- `docs/bankconnect/BANKCONNECT_IMPLEMENTATION_STATUS.md` — what is and is not implemented.
- `docs/bankconnect/BANKCONNECT_API_AND_OPERATIONS.md` — routes, permissions, upload and deployment configuration.
- `docs/bankconnect/BANKCONNECT_SECURITY_AND_APPROVAL_GATES.md` — security controls, residual risks and approval requirements.
- `TITech_EXECUTION_REPORT.md` — execution evidence and readiness decision.
- `TITech_EXECUTION_CHANGED_FILES.md` — this change discovery register.
- `reports/official-theme-audit.json` — latest official-theme gate output.
- `reports/rbac-security-gate.json` — latest RBAC gate output.
- `reports/test-discovery-audit.json` — latest test-discovery gate output.

## Modified files

- `backend/.env.example` — documented BankConnect AES evidence encryption key/version placeholders.
- `backend/.env.production.example` — documented production secret-manager placeholders for evidence encryption.
- `backend/routes/index.js` — mounted BankConnect router inside the existing authentication and tenant-authorization middleware chain.
- `backend/security/rbacPolicy.js` — added explicit BankConnect view/account/import/authorization-review/reconciliation/beneficiary/payment/audit/connector permission identifiers and tenant-admin baseline permissions.
- `frontend/src/navigation/navigationRegistry.js` — added BankConnect authenticated institutional navigation entry.
- `frontend/src/components/Navbar.jsx` — mapped BankConnect navigation to an existing Landmark icon.
- `frontend/src/routes/AppRoutes.jsx` — registered the lazy BankConnect page route.
- `frontend/src/pages/Dashboard.jsx` — applied source-aware group presentation helpers to group cards; no hard-coded production statistics were added.
- `package.json` — added `test:bankconnect` and `test:group-presentation` and inserted them into the root dependency-free CI test chain.
- `scripts/tests/navigation-routes-contract.test.mjs` — extended the existing mounted-route contract to verify the BankConnect React route is registered.
- `scripts/tests/navbar-discovery-contract.test.mjs` — extended the existing authenticated service-discovery contract to verify the BankConnect navigation entry.
- `TITECH_PLATFORM_TRUTH.md` — added the current BankConnect scope, source findings, test evidence and outstanding release blockers.

## Deleted or renamed files

- **No intentional application source file deletion.** The archive contained `frontend/public/images/independent Circular Seal.png` (narrow no-break space U+202F). The extraction layer initially materialised the filename with a `#U202f` escape. The path was restored to the exact original Unicode filename in the working tree; the image bytes were preserved.

## Discovery procedure

The changed-file register was generated by reading the uploaded ZIP central directory and byte-comparing each entry against the working tree. The archive has no `.git` metadata, so a Git diff, branch/commit identity and working-tree status cannot be asserted.


## 9 December 2026 — archive-local zero-byte regression gate and E2E reassessment

See `docs/evidence/2026-12-09-e2e-remediation/FILE_CHANGE_DISCOVERY.md` for the complete file-by-file register. New code: `scripts/config/zero-byte-baseline.json`, `scripts/zero-byte-regression-gate.mjs`, `scripts/zero-byte-regression-gate.test.mjs`. Modified: `package.json`, `README.md`, `TITECH_PLATFORM_TRUTH.md`, `TITech_EXECUTION_REPORT.md`, and current SACCO onboarding evidence documents. Detailed machine logs and the 201-row zero-byte CSV are under `docs/evidence/2026-12-09-e2e-remediation/`. No auth, ledger, payment, reconciliation or external provider authority was replaced.


## 11 December 2026 — Government & Community Development Programme foundation

An archive-local PDM/Emyooga source foundation has been added under `backend/modules/government-programmes/` and `frontend/src/pages/government-programmes/`. It uses the existing authenticated tenant route registry, action RBAC, canonical consent check, transactional Mongoose/audit path, React route/navigation registry and official semantic light/dark theme tokens. It contains programme drafts, policy-source attestation, organisation and beneficiary review, PRF/seed-capital application draft/review and a funding-request reference only. It does **not** post to the ledger, initiate payment, confirm public funding receipt or provide an official government integration.

The PDM seven-pillar and Emyooga 18-category entries are reference catalogues based on the user-supplied brief; current official policy and effective rules still require verification. All programme flags remain false and `productionApproved=false`. Unit, source-contract, route/navigation, theme, organization, contact, RBAC, zero-byte and selected existing USSD suites passed as recorded in `docs/evidence/2026-12-11-government-programmes-implementation/`. The archive has no Git metadata; no GitHub push or Render deployment is claimed. Node/npm in this workspace are below the repository contract and dependencies were absent, so database integration, complete build and browser E2E remain blocked.

See `docs/government-programmes/README.md` and the dated [evidence package](docs/evidence/2026-12-11-government-programmes-implementation/README.md). Current active identity remains **TITech Community Capital**, registered entity **TITECH CAPITAL - SMC LTD.**, tagline **Community Finance. Stronger Together.**
