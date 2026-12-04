# Step-by-step folder and file change discovery — 4 December 2026

## 1. Input baseline

- Input artifact: `titech-community-capital-main.zip`.
- Extraction root: repository root `titech-community-capital-main/`.
- ZIP integrity: extracted successfully; 5,019 archive entries were enumerated.
- Git metadata: `.git` is absent; no branch, commit, upstream or Git diff can be established.
- Environment: Node.js `v22.16.0`; npm `10.9.2`; required runtime is Node.js `>=24.15.0` and npm `>=11.0.0`.

## 1.1 Measured archive-to-worktree delta

The byte-level comparison against the uploaded ZIP found **31 added files, 5 modified files and 0 deleted files**. The five modified files are the four current-truth/report overlays plus `backend/modules/refugee-partners/refugeePartner.service.js`. No application source was deleted. `FILE_CHANGE_MANIFEST.csv` contains per-file byte counts and SHA-256 hashes; the manifest excludes itself to avoid a recursive self-hash. The original circular-seal image path, including its Unicode narrow no-break space, was restored exactly.

## 2. Source discovery path

1. **Brand and organization:** `branding/BRAND_MANIFEST.json`, `branding/TITECH_OFFICIAL_THEME.json`, `branding/TITECH_ORGANIZATION_PROFILE.json`, `frontend/src/branding/*`, `frontend/src/branding/officialContacts.js`.
2. **Backend route integration:** `backend/routes/index.js`, `backend/modules/refugee-partners/refugeePartner.routes.js`, `backend/modules/insurance/insurance.routes.js`, `backend/modules/identity-onboarding/identityOnboarding.routes.js`.
3. **Partner service and persistence:** `backend/modules/refugee-partners/refugeePartner.service.js`, `backend/modules/refugee-partners/models/RefugeeServingOrganisationProfile.js`, `backend/modules/audit/audit.service.js`, `backend/modules/secure-documents/`.
4. **Insurer controls:** `backend/modules/insurance/insurance.service.js`, `insurance.policy.js`, models and tests under `backend/tests/unit/inclusive-onboarding/`.
5. **Frontend protected workflow:** `frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.jsx`, its CSS, `frontend/src/routes/AppRoutes.jsx`, `frontend/src/navigation/navigationRegistry.js`.
6. **Pension/administrator discovery:** repository source search for `PensionConnect` and `Zamara` in backend/frontend found no implementation. Public partner pages were reviewed and findings were written to `docs/integrations/pensionconnect/ZAMARA_INTEGRATION_SPEC.md`.
7. **Current group/offline status:** `docs/evidence/sacco-vsla-onboarding/EXECUTION_DELTA_2026-12-04.md` and the combined offline/USSD evidence directory were retained as historical evidence, not replaced.
8. **Enterprise release state:** the canonical platform truth and dated enterprise evidence were inspected; the release decision remains blocked.

## 3. Exact files added

- `backend/tests/unit/inclusive-onboarding/refugee-partner.transaction-contract.test.mjs` — verifies that both partner mutations use a MongoDB transaction, propagate the session to profile saves and audit events, and validate evidence within tenant scope.
- `docs/integrations/pensionconnect/ZAMARA_INTEGRATION_SPEC.md` — documented public Zamara discovery and safe future integration contract; explicitly records unknown partner/private API details.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/SCOPE_COMPLETENESS_MATRIX.md` — cross-prompt capability and gap status.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/RELEASE_DECISION.md` — current release decision and blockers.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/STEP_BY_STEP_FILE_DISCOVERY.md` — this file.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/TEST_RESULTS.md` — executed tests and blocked checks.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/EXECUTION_REPORT.md` — implementation and progress summary.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/MASTER_EXECUTION_PROMPT.md` — consolidated reusable prompt for all four supplied engineering scopes and the current inclusive-partner requirement.
- `docs/evidence/2026-12-04-integrated-enterprise-remediation/FILE_CHANGE_MANIFEST.csv` — exact archive-to-worktree file delta.

## 4. Exact files modified

- `backend/modules/refugee-partners/refugeePartner.service.js` — adds `mongoose.startSession()` / `withTransaction()`; evidence and profile reads participate in the session; profile saves and append-only audit events participate in the same transaction; transaction uses primary/snapshot/majority settings and always closes the session.
- `TITECH_PLATFORM_TRUTH.md` — adds a 4 December current-truth overlay without rewriting prior dated snapshots.
- `TITech_EXECUTION_REPORT.md` — adds the current execution result and release caveats.
- `TITech_EXECUTION_CHANGED_FILES.md` — adds the current changed-file summary; prior change history remains below.
- `TITECH_IMPLEMENTATION_INVENTORY.md` — adds current scope/coverage status while preserving dated historical inventory.

## 5. Intentionally unchanged

- No product identity or tagline was renamed.
- No palette, logo, theme tokens or dashboard CSS was globally replaced; theme audit already passed.
- No `ApplicationV2`, `AuthV2`, `LedgerV2`, `DashboardV2`, `BootstrapV2`, duplicate tenant resolver, wallet or payment authority was added.
- No feature flags were enabled.
- No unverified bank, insurer, provider, pension administrator or humanitarian partner was marked connected/approved.
- No member balance, ledger, settlement or historical financial record was fabricated or rewritten.
- No files were intentionally deleted.

## 6. Why the audit and tests are intentionally bounded

The transaction contract tests are source-level assertions; they do not substitute for a MongoDB replica-set integration test. The current runner fails the repository runtime gate and has no installed application dependency tree, MongoDB replica set, Redis service or browser automation environment. The release blocker register therefore remains open.
