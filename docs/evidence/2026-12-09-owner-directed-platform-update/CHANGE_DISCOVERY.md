# Step-by-step folder and file change discovery

## 1. Repository root

- **Modified `README.md`** — added the current uploaded-archive evidence notice; updated project metadata date; displayed registered company name, ERN, official email, telephone, WhatsApp, correspondence address, active tagline and verification caveat.
- **Modified `TITECH_PLATFORM_TRUTH.md`** — prepended a dated record for this exact archive, including real archive hash, archive-marker limitation, current runtime/test outcomes and the NOT READY decision.

## 2. Branding and theme discovery (inspected; preserved)

- `branding/BRAND_MANIFEST.json`
- `branding/TITECH_OFFICIAL_THEME.json`
- `branding/TITECH_ORGANIZATION_PROFILE.json`
- `frontend/src/branding/brand.js`
- `frontend/src/branding/brand.css`
- `frontend/src/branding/theme.js`
- `frontend/src/branding/official-theme.css`
- `frontend/src/branding/themeTokens.js`
- `frontend/src/branding/dashboard-theme.css`
- `mobile/branding/titech-theme.tokens.json`

These files already passed the official identity/theme audit. No palette or source-of-truth rewrite was necessary.

## 3. Dashboard styling discovery (inspected; preserved)

- 87 non-brand frontend CSS files were scanned by the official theme audit.
- 17 dashboard roots/theme contracts passed.
- 0 hard-coded official palette literals were detected in the scanned CSS.
- No dashboard stylesheet was modified; browser visual QA could not run because Vite and browser dependencies are not installed.

## 4. Onboarding and route discovery (inspected; not activated)

- `frontend/src/routes/AppRoutes.jsx` is the canonical frontend route registry.
- `frontend/src/pages/onboarding/SaccoRegistration.jsx`, `OnboardingDashboard.jsx` and `OnboardingAPI.js` exist but are not mounted.
- `backend/modules/onboarding/onboarding.routes.js` is not mounted by `backend/routes/index.js`.
- The current repository evidence says the old page/API must not be exposed before alignment with canonical tenant context, action RBAC, identity/consent, server-side drafts, approval and financial account mapping.
- `/inclusive-onboarding` is already mounted and its 33 targeted unit tests pass; this does not establish external insurer authorization.

## 5. Financial and operational source checks

- `scripts/financial-static-gate.mjs` — PASS (12 canonical files).
- `scripts/rbac-security-gate.mjs` — PASS.
- `scripts/enterprise-gate.mjs --syntax` — PASS (2,677 files parsed).
- `scripts/official-theme-audit.mjs` — PASS.
- `scripts/organization-profile-gate.mjs` and `scripts/official-company-contact-gate.mjs` — PASS.
- `scripts/zero-byte-regression-gate.mjs` test contract — 4/4 PASS.
- `reports/titech-enterprise-master-gate.json` — 23 blocker rows; production approval false.

## 6. New evidence directory

`docs/evidence/2026-12-09-owner-directed-platform-update/`

Contains `REPOSITORY_BASELINE.md`, `IMPLEMENTATION_REPORT.md`, `PLATFORM_PROGRESS.md`, `UI_STYLING_REMEDIATION.md`, `TEST_EVIDENCE.md`, `RELEASE_DECISION.md`, `PILOT_READINESS_SCORECARD.md`, `RELEASE_BLOCKER_SNAPSHOT.csv`, `CHANGE_MANIFEST.csv` and this discovery guide. Raw command outputs are under `logs/`.

## 7. Generated report files

The following reports were refreshed by executed repository commands:

- `reports/official-theme-audit.json`
- `reports/official-company-contact-gate.json`
- `reports/evidence/golden-money-path-proof.json`
- `reports/titech-enterprise-master-gate.json`

No frontend, backend, database model, API route or CSS business implementation file was changed in this incremental archive update. This is intentional: the requested identity and theme sources already passed their checks, while the legacy SACCO onboarding path remains unsafe to activate without its missing integration evidence.
