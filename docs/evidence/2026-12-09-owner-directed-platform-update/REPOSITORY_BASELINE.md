# Repository baseline — 9 December 2026

## Source provenance

- Source: user-uploaded `titech-community-capital-main.zip`.
- Archive SHA-256: `0650ba33b5361b63d6330043e3ac12f75ded0f89fbcdf50406db9a179488747f`.
- ZIP comment marker: `a6667a49fc1d71703f74b80189cb7fe7adbb4a7b`. This is archive metadata only and is not independently verified as a Git commit SHA.
- Extracted regular files: **4,418**.
- Current zero-byte files: **201**.
- `.git` directories: **0**.
- `node_modules` directories: **0**.
- Remote GitHub `main` SHA, branch ancestry, worktree state and deployment SHA: **not verifiable from this archive**.

## Toolchain

| Item | Observed | Repository requirement | Result |
|---|---|---|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED / mismatch |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED / mismatch |
| Frontend dependencies | not installed | Vite/Vitest required | BLOCKED |
| Backend dependencies | not installed | Jest/ESLint required | BLOCKED |

No dependency installation was attempted under the unsupported local toolchain. No production `.env`, provider credentials or customer data were added.

## Canonical source map inspected

| Area | Canonical paths inspected | Finding |
|---|---|---|
| Product/company identity | `branding/TITECH_OFFICIAL_THEME.json`, `branding/TITECH_ORGANIZATION_PROFILE.json`, `branding/BRAND_MANIFEST.json` | Product name, legal entity, ERN, contacts, postal correspondence and tagline are already represented. |
| Web theme runtime | `frontend/src/branding/theme.js`, `official-theme.css`, `brand.css`, `dashboard-theme.css`, `themeTokens.js` | Existing light/dark theme runtime and semantic theme tokens are present. |
| Dashboard styles | `frontend/src` CSS files and `scripts/official-theme-audit.mjs` | 87 CSS files scanned; 17 dashboard contracts pass. |
| Frontend routes | `frontend/src/routes/AppRoutes.jsx` and `frontend/src/navigation/navigationRegistry.js` | Canonical authenticated route registry is preserved. |
| Legacy SACCO onboarding | `frontend/src/pages/onboarding/SaccoRegistration.jsx`, `OnboardingDashboard.jsx`, `OnboardingAPI.js` | Pages exist but are not mounted. |
| Backend onboarding | `backend/modules/onboarding/onboarding.routes.js`, `backend/routes/index.js` | Legacy onboarding router is not mounted in the canonical API registry. |
| Current inclusive onboarding | `frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.jsx` and corresponding backend module | Current participant/insurer workflows have targeted unit/contract coverage; no browser/database journey was run. |
| Financial integrity | canonical payment/finance services plus `scripts/financial-static-gate.mjs` | Financial static gate passes; runtime database/provider settlement is not proven. |
| Release/zero-byte evidence | `reports/titech-enterprise-master-gate.json`, `scripts/zero-byte-regression-gate.mjs` | 23 blocking rows; 201 empty files remain explicitly inventoried. |

## Source-control limitation

The uploaded ZIP has no Git metadata. The archive marker and archive hash do not establish a checked-out branch, current `main`, local changes, remote synchronization or GitHub push status. A fresh Git clone/fetch in an authorized environment is required before a commit-level release claim can be made.
