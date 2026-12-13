# Step-by-step repository discovery and progress guide

This guide explains where to open the changed areas and how to follow the new programme-discovery path through the existing application.

## A. Start with the authoritative progress record

1. Open `TITECH_PLATFORM_TRUTH.md` at the repository root.
2. Read the first section dated **13 December 2026**.
3. Follow the linked evidence folder `docs/evidence/2026-12-13-platform-discovery-and-assurance/`.
4. Read `BASELINE.md` before interpreting any test result. It identifies the uploaded ZIP as the source baseline, explains that the archive has no Git metadata and records the unsupported execution runtime.

## B. Follow the active dashboard discovery route

1. Open `frontend/src/navigation/navigationRegistry.js`.
2. Find the canonical `governmentProgrammes` record with the label **Government & Community Development Programmes** and destination `/programmes`.
3. Confirm the existing role allowlist remains in place. The UI shows the link only for the configured platform-admin, tenant-admin and programme roles.
4. Confirm the navigation item is no longer hidden by `VITE_GOVERNMENT_PROGRAMMES_ENABLED`. This flag is an operational feature switch, not a reason to hide a read-only discovery link.
5. Open `frontend/src/pages/Dashboard.jsx` and inspect `dashboardNavigation`; the main Dashboard menu renders entries obtained from `getNavigationItems` in the canonical registry.
6. Open `frontend/src/pages/platform/PlatformHomePage.jsx`; its service directory also derives cards from the same `getNavigationItems` result and `platformDiscovery` metadata.
7. Navbar and AdminLayout use the same registry, so the change does not introduce a second menu authority.

## C. Follow the route into the programme workspace

1. Open `frontend/src/routes/AppRoutes.jsx`.
2. Locate `ROUTES.GOVERNMENT_PROGRAMMES` (`/programmes`).
3. Confirm the authenticated route mounts `GovernmentProgrammesPage` directly, instead of redirecting to `/dashboard` when the Vite flag is off.
4. Open `frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx` and its paired `GovernmentProgrammesPage.css`.
5. Confirm the PDM and Emyooga options are selectable and represented in the URL as `?programme=PDM` or `?programme=EMYOOGA`.
6. When backend operations are disabled, the page shows the capability-disabled state and does not manufacture programme rows or summary counts.

## D. Verify the security boundary was not weakened

1. Open `backend/routes/index.js`; the government-programme routes remain mounted under authenticated tenant authorization.
2. Open `backend/modules/government-programmes/governmentProgramme.routes.js`.
3. Confirm the router's `requireCapabilityFlag('TITECH_GOVERNMENT_PROGRAMMES_ENABLED')` remains in front of read and write endpoints.
4. Confirm each endpoint retains action-level `requirePermission('programmes:...')` checks.
5. Confirm programme activation has the separate `TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED` gate.
6. Open `backend/modules/government-programmes/governmentProgramme.service.js` to inspect the underlying policy, tenant, consent, approval and funding-request revalidation. Funding requests remain non-posting records; this module does not perform disbursement or ledger posting.

## E. Inspect tests and generated evidence

1. Open `scripts/tests/government-programme-discovery-contract.test.mjs` for the route/navigation/disabled-state regression checks.
2. Open `scripts/government-programme-contract-gate.mjs` for the repository-level assertions that discovery can be visible while backend operations remain fail-closed.
3. Read `TEST_RESULTS.md` for results and evidence filenames.
4. Read `logs/programme-navigation-tests.log`, `logs/government-programme-tests.log`, `logs/government-programme-contract-gate.log` and `logs/render-contract-tests.log` for raw test output.
5. Inspect `logs/theme-audit.json`, `logs/organization-gate.json`, `logs/company-contact-gate.json`, `logs/financial-static-gate.log`, `logs/rbac-gate.log` and `logs/zero-byte-gate.json` for brand, contacts, financial, security and repository-integrity evidence.
6. The source gates also emitted `reports/official-theme-audit.json`, `reports/official-company-contact-gate.json` and `reports/rbac-security-gate.json` at the repository root.

## F. Understand what did not change

1. `frontend/src/pages/onboarding/SaccoRegistration.jsx` and `OnboardingDashboard.jsx` remain present but unmounted.
2. `frontend/src/pages/onboarding/OnboardingAPI.js` includes a legacy browser-side tenant-header convention and points to legacy `/onboarding/saccos` endpoints; the legacy route is not registered in the active backend route index. Do not mount that UI/API as-is.
3. The reason for preserving the unmounted boundary is recorded in `scripts/tests/sacco-registration-privacy-contract.test.mjs` and in the previous platform-truth entries: canonical institution tenant provisioning, server-derived tenant context, RBAC, consent, safe draft handling, documents, approvals and financial-account mapping require an integrated replacement/adapter before exposure.
4. No database model, migration, provider adapter, ledger service, theme system, CSS palette or authentication authority was added or replaced in this increment.

## G. Next validation steps in a supported engineering environment

1. Use Node.js `24.15.0` or later and npm `11.0.0` or later.
2. Run the repository's safe deterministic install for root, backend and frontend packages.
3. Run frontend and backend builds, lint, unit/integration suites and browser E2E.
4. Start isolated MongoDB replica-set and Redis services; verify migrations and two-tenant adversarial behavior.
5. Obtain Render build/deploy logs and dashboard settings to establish the exact historical exit-127 command and verify a deployed SHA.
6. Continue the institutional onboarding and SACCO/VSLA/Chama/ROSCA financial lifecycle remediation only through canonical tenant, member, permission, account, payment, ledger and reconciliation services.
7. Keep all provider/government/regulatory integrations disabled until their own evidence and approvals are recorded.
