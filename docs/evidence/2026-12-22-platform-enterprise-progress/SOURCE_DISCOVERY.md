# Step-by-step folder and file discovery

This is the discovery path used to assess the current archive. It names canonical files where found and identifies what each location establishes.

## 1. Repository/runtime and release contracts

- `package.json`, `package-lock.json`: root command orchestration and root lockfile.
- `backend/package.json`, `backend/package-lock.json`: Express ESM backend scripts/dependencies; `pino` is declared.
- `frontend/package.json`, `frontend/package-lock.json`: React/Vite frontend scripts/dependencies; `vite` is declared.
- `.nvmrc`, `.node-version`, `.npmrc`: Node 24.15.0 pin and strict engine policy.
- `render.yaml`, `vercel.json`: deployment/build contract only; not proof of live host configuration.
- `scripts/release-readiness-gate.mjs`, `scripts/production-approval-gate.mjs`, `scripts/titech-enterprise-master-gate.mjs`: static and evidence-based release checks.

## 2. Company profile, visual identity and localization

- `branding/TITECH_ORGANIZATION_PROFILE.json`: canonical legal name, ERN, contact values, postal correspondence address and documentary-verification boundary.
- `branding/TITECH_OFFICIAL_THEME.json`, `branding/BRAND_MANIFEST.json`, `frontend/src/branding/brand.js`, `frontend/src/branding/brand.css`, `frontend/src/branding/official-theme.css`: nine-colour theme authority and semantic tokens.
- `branding/reference/TITech_FinTech_Platform_Hosting_Guide_2026-09-30.png`: existing supplied theme reference image.
- `frontend/src/i18n/I18nProvider.jsx`, `LanguageSelector.jsx`, `i18nCore.mjs`, `resources.js`, `locales/registry.json`, `localePreferenceStorage.mjs`: one locale authority and selector.
- Selector mount points: `frontend/src/components/Navbar.jsx` (desktop and mobile), `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`; application root provider: `frontend/src/main.jsx`.
- `scripts/i18n-validation.mjs`, `scripts/i18n-production-gate.mjs`, `scripts/uganda-language-catalogue.test.mjs`: structural coverage, protected human-review gate and catalogue checks.

## 3. Routes, navigation and institutional/group onboarding

- `frontend/src/navigation/navigationRegistry.js`: canonical role/feature-filtered navigation registry.
- `frontend/src/routes/AppRoutes.jsx` and `frontend/src/main.jsx`: active client route/provider composition.
- `frontend/src/pages/CreateGroupV2.jsx` and its CSS: canonical newer group-creation screen discovered for this source snapshot.
- `frontend/src/pages/GroupList.jsx`, `GroupDetails.jsx`, `SavingsAccounts.jsx`: group and savings presentation/operations surfaces.
- `frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.jsx` and CSS: institution-led inclusive/refugee/host-community onboarding surface.
- `frontend/src/pages/public/InstitutionalPublicPages.jsx`: public institution/service discovery and lead/demo paths.
- `frontend/src/pages/onboarding/SaccoRegistration.jsx` and `OnboardingDashboard.jsx`: legacy components; neither is referenced by `AppRoutes.jsx`, `App.jsx` or `navigationRegistry.js` in this snapshot. Do not activate them blindly; reconcile their intended behavior into the canonical mounted workflow if required.
- `backend/routes/index.js`, `backend/models/`, `backend/services/`, `backend/modules/`: authoritative backend registration and domain logic. `scripts/tests/sacco-vsla-onboarding-contract.test.mjs` checks group type and fail-closed missing-account presentation boundaries.

## 4. USSD and offline

- `backend/modules/ussd/ussd.contract.js`, `ussd.menu.js`, `ussd.provider-registry.js`, `ussd.routes.js`: provider-neutral callback contracts, menu logic, adapter registry and callback router.
- `backend/routes/index.js`: mounts the USSD callback router once at `/api/v1/channels/ussd`.
- `backend/.env.example`: USSD enablement/provider allowlist and transaction feature switches default off.
- `frontend/src/offline/browserOutbox.js`, `constants.js`, `crypto.js`, `db.js`, `deviceIdentity.js`, `eventStore.js`, `syncService.js`: IndexedDB/outbox/device/sync client foundations.
- `backend/modules/offline/models/OfflineDevice.js`, `OfflineEvent.js`, controllers, routes and services: device/synchronization backend foundations.
- `backend/routes/index.js`: mounts the offline router below `/api/v1/offline` with authentication and tenant authorization.
- `backend/modules/offline/routes/offline-sync.routes.js`: capability, permission, device-authentication and readiness middleware.
- `docs/OFFLINE_SYNC.md`, `docs/api/offline-sync.md`, `docs/security/OFFLINE_LOCAL_DATA_BOUNDARY.md`, `docs/security/ussd-callback-security.md`: existing technical/security documentation.

## 5. MindCare and UbuntuFloat

- `frontend/src/pages/mindcare/MindCarePage.jsx` and CSS: MindCare discovery page.
- `backend/modules/mindcare/mindcare.featureFlags.js`: fail-closed policy boundary. No full clinical data/API workflow was found in the reviewed module path.
- `backend/tests/unit/mindcare/`: policy/source contract tests.
- `frontend/src/pages/ubuntu-float/UbuntuFloatPage.jsx` and CSS: UbuntuFloat workspace.
- `backend/modules/ubuntu-float/`: agent/profile/position/advance-application domain foundation and route/controller/service code.
- `backend/modules/ubuntu-float/domain/capabilities.js`: explicit capability flags; advance intake, provider identity, credit approval, disbursement, repayment and live transfer operations remain disabled.
- `backend/modules/ubuntu-float/tests/` and `backend/tests/unit/ubuntu-float/`: unit/domain/security contract coverage.
- `docs/mindcare/MINDCARE_IMPLEMENTATION_STATUS.md` and historical `docs/ubuntu-float/UBUNTFLOAT_IMPLEMENTATION_STATUS_2026-10-22.md`: previous implementation boundaries; current summaries are in this package.

## 6. Financial integrity and shared controls

- Existing payment orchestration, provider attempts, settlement, financial transaction, ledger, reconciliation, audit, tenant and RBAC services remain canonical.
- `scripts/financial-static-gate.mjs` checks 12 canonical financial source files.
- `scripts/rbac-security-gate.mjs` verifies source-level authorization contracts.
- `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED` remains the required fail-closed boundary; static group-wallet tests prevent an unauthorized read and synthetic-zero response.
- No actual provider-settled contribution or reconciliation was executed in this environment.

## 7. Evidence and deployment

- `artifacts/platform-truth/`: machine-readable archive/source provenance and deployment sync state.
- `artifacts/build/`: runtime and dependency verification.
- `artifacts/chat/`, `artifacts/e2e/`: chat readiness and browser E2E status.
- `artifacts/release/`: gate matrix, blockers and release decision.
- `docs/evidence/2026-12-22-platform-enterprise-progress/`: this current evidence package.

The source is an uploaded ZIP with no `.git`. All file-level changes in this update are evidence/documentation updates. No runtime app source file, database migration, package manifest or lockfile was modified because no application-code remediation was proven safe and testable under the available runtime.
