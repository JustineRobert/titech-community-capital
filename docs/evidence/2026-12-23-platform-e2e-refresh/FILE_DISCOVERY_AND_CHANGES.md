# Step-by-step source folder discovery and exact changed-file register

## 1. Repository/runtime and release control

- `package.json`, `package-lock.json` — root command orchestration, CI chain, project engines.
- `backend/package.json`, `backend/package-lock.json` — Express ESM dependency/test/build contract; `pino` declared.
- `frontend/package.json`, `frontend/package-lock.json` — React/Vite production build and Vitest; `vite` declared.
- `.nvmrc`, `.node-version`, `.npmrc` — Node `24.15.0` pin and strict engine enforcement.
- `.github/workflows/` — CI/security/deployment workflow sources.
- `scripts/` — theme/identity/i18n/financial/RBAC/USSD/deployment gates and contract tests.

## 2. Identity, logo and official colour themes

- `branding/TITECH_ORGANIZATION_PROFILE.json` — canonical legal entity/contact record and verification caveat.
- `branding/TITECH_OFFICIAL_THEME.json` — authoritative nine-colour palette and semantic role map.
- `branding/BRAND_MANIFEST.json` — canonical circular logo, reference image and platform palette.
- `branding/official/`, `branding/generated/`, `branding/reference/` — approved logo, generated variants and supplied theme reference.
- `frontend/src/branding/brand.js`, `brand.css`, `official-theme.css`, `themeTokens.js`, `theme.js`, `dashboard-theme.css` — centralized brand and theme runtime.
- `mobile/branding/titech-theme.tokens.json` — mobile parity contract.

## 3. Languages and preference persistence

- `frontend/src/i18n/I18nProvider.jsx`, `LanguageSelector.jsx`, `i18nCore.mjs`, `resources.js` — one locale authority and selector.
- `frontend/src/i18n/locales/registry.json` and `frontend/src/i18n/locales/{en,sw,fr,ar}/` — enabled locales and bundled namespaces.
- `frontend/src/components/Navbar.jsx`, `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`, `frontend/src/main.jsx` — selector mounts/provider bootstrap.
- `scripts/i18n-validation.mjs`, `scripts/i18n-production-gate.mjs`, `scripts/i18n-core.test.mjs`, `scripts/uganda-language-catalogue.test.mjs` — parity, production-review gate and local language catalogue validation.

## 4. Routes, navigation and dashboards

- `frontend/src/navigation/navigationRegistry.js` — canonical role/feature-filtered navigation.
- `frontend/src/routes/AppRoutes.jsx`, `frontend/src/main.jsx` — mounted route and provider composition.
- `frontend/src/pages/` — active operational, onboarding, reporting, MindCare, UbuntuFloat and other workspace pages.
- `frontend/src/pages/inclusive-onboarding/` — partner-led refugee/host-community and inclusion flow.
- `frontend/src/pages/onboarding/SaccoRegistration.jsx`, `OnboardingDashboard.jsx` — legacy components not to be activated independently of canonical routes.
- `docs/platform/DASHBOARD_INVENTORY.md`, `DASHBOARD_E2E_MATRIX.md` — source-level dashboard inventory and acceptance matrix.

## 5. Financial core, institution and group

- `backend/routes/index.js` — canonical route composition.
- `backend/models/`, `backend/services/`, `backend/controllers/`, `backend/middleware/` — existing institution/member/group/tenant/payment/ledger/reconciliation/audit authorities.
- `frontend/src/pages/CreateGroupV2.jsx`, `GroupList.jsx`, `GroupDetails.jsx`, `SavingsAccounts.jsx` — canonical group UI surfaces in this snapshot.
- `scripts/financial-static-gate.mjs`, `scripts/rbac-security-gate.mjs`, group-policy tests — static financial and permission contracts.

## 6. USSD and offline

- `backend/modules/ussd/ussd.contract.js`, `ussd.menu.js`, `ussd.provider-registry.js`, `ussd.routes.js` — provider-neutral callback and serialization boundary.
- `backend/routes/index.js` — USSD router is registered under `/api/v1/channels/ussd`.
- `frontend/src/offline/browserOutbox.js`, `constants.js`, `crypto.js`, `db.js`, `deviceIdentity.js`, `eventStore.js`, `syncService.js` — IndexedDB event/outbox/device/sync client.
- `backend/modules/offline/` — server-side device/event models, controllers, routes, services.
- `docs/OFFLINE_SYNC.md`, `docs/api/offline-sync.md`, `docs/security/` — offline and callback security contracts.

## 7. MindCare and UbuntuFloat

- `frontend/src/pages/mindcare/MindCarePage.jsx` and CSS — public discovery/information page.
- `backend/modules/mindcare/mindcare.featureFlags.js` — fail-closed service/clinical capability policy.
- `frontend/src/pages/ubuntu-float/UbuntuFloatPage.jsx` and CSS — agent workspace surface.
- `backend/modules/ubuntu-float/` — agent/profile/position and controlled advance foundations.
- `backend/modules/ubuntu-float/domain/capabilities.js` — capability registry and disabled finance/provider flags.

## 8. Changed files in this archive-local update

### Existing files prepended with a current-status entry

1. `README.md` — corrected archive provenance and links to 23 December evidence.
2. `TITECH_PLATFORM_TRUTH.md` — current source/test/deployment/release truth; older historical entries retained.
3. `TITECH_IMPLEMENTATION_INVENTORY.md` — source identity and current capability maturity update; older historical entries retained.

### New documentation/evidence files

4. `TITech_Implementation_Change_Report_2026-12-23.md` — concise current change and release record.
5. `docs/evidence/2026-12-23-platform-e2e-refresh/README.md`.
6. `docs/evidence/2026-12-23-platform-e2e-refresh/SOURCE_IDENTITY.md`.
7. `docs/evidence/2026-12-23-platform-e2e-refresh/TEST_RESULTS.md`.
8. `docs/evidence/2026-12-23-platform-e2e-refresh/DASHBOARD_THEME_AUDIT.md`.
9. `docs/evidence/2026-12-23-platform-e2e-refresh/PLATFORM_PROGRESS_MATRIX.md`.
10. `docs/evidence/2026-12-23-platform-e2e-refresh/FILE_DISCOVERY_AND_CHANGES.md`.
11. `docs/evidence/2026-12-23-platform-e2e-refresh/DEPLOYMENT_AND_RELEASE.md`.
12. `docs/evidence/2026-12-23-platform-e2e-refresh/BLOCKERS_AND_NEXT_STEPS.md`.
13. `docs/evidence/2026-12-23-platform-e2e-refresh/test-logs/focused-rerun.log`.
14. `docs/evidence/2026-12-23-platform-e2e-refresh/test-logs/build-ci-and-live-checks.log`.
15. `docs/evidence/2026-12-23-platform-e2e-refresh/SHA256SUMS.txt`.

### Generated machine-readable validation artifacts

13. `reports/i18n-coverage-2026-12-23.json` — generated by the executed i18n structural validation script.
14. `reports/official-theme-audit.json` — fresh official theme audit result.
15. `reports/official-company-contact-gate.json` — fresh legal identity/contact gate result.
16. `reports/rbac-security-gate.json` — fresh RBAC static gate result.

## 9. Not changed

No frontend/backend application runtime source, CSS/theme-token implementation, authentication, JWT/refresh-cookie handling, tenant/RBAC, payment adapter, ledger, reconciliation, database model, migration, Redis configuration, feature flags, package manifest, lockfile or deployment configuration was modified. No files were deleted. No user code was intentionally overwritten.

This narrow scope is deliberate: the host cannot satisfy the project's Node/npm engine contract, dependencies are not installed, and no database/Redis/browser/provider test environment is connected. Financial/security runtime code must not be changed without being able to execute the corresponding regression and integration tests.
