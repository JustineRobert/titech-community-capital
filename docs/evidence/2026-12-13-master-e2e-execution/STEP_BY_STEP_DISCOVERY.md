# Step-by-step folder and file discovery guide

This guide follows actual canonical ownership in the uploaded source archive. It does not infer functionality from filenames alone.

## 1. Establish repository truth and release status

1. `TITECH_PLATFORM_TRUTH.md` — rolling platform status and prior evidence links.
2. `docs/evidence/2026-12-13-platform-discovery-and-assurance/` — current archive-local programme discovery work.
3. `docs/evidence/2026-12-13-master-e2e-execution/` — this turn's baseline, changed-file list, exact tests and blockers.
4. `TITECH_IMPLEMENTATION_INVENTORY.md` and `TITech_EXECUTION_REPORT.md` — broader historic inventory and assessments; confirm dates before treating any entry as current.

## 2. Discover PDM and Emyooga from the application

1. `frontend/src/navigation/navigationRegistry.js` — canonical programme menu record, authorized role allowlist and discovery text.
2. `frontend/src/pages/Dashboard.jsx` — the main Dashboard derives entries from `getNavigationItems`.
3. `frontend/src/pages/platform/PlatformHomePage.jsx` — Platform Home service discovery uses the same canonical registry.
4. `frontend/src/components/Navbar*` and `frontend/src/layouts/AdminLayout.jsx` — shared navigation surfaces; do not add a second registry.
5. `frontend/src/routes/AppRoutes.jsx` — authenticated `/programmes` route and lazy page mount.
6. `frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx` — programme chooser, URL-backed PDM/Emyooga selection, current administrative workspace and non-posting funding-request UI.
7. `frontend/src/pages/government-programmes/GovernmentProgrammesPage.css` — responsive styles using semantic tokens.
8. `scripts/tests/government-programme-discovery-contract.test.mjs` — discovery, route, role visibility and disabled-action regression contracts.

Approved discovery URLs after authentication:

- `/programmes?programme=PDM`
- `/programmes?programme=EMYOOGA`

The canonical route path is `/programmes`; programme selection is URL-backed query state. The query URLs are not public access bypasses.

## 3. Follow backend authority and data ownership

1. `backend/routes/index.js` — canonical versioned route mount.
2. `backend/modules/government-programmes/governmentProgramme.routes.js` — route-level capability and action permission checks.
3. `backend/modules/government-programmes/governmentProgramme.controller.js` — HTTP boundary.
4. `backend/modules/government-programmes/governmentProgramme.service.js` — tenant-scoped business operations, policy/consent checks, application transition and funding-request revalidation.
5. `backend/modules/government-programmes/governmentProgramme.policy.js` — allowed classifications, states and transition policy.
6. `backend/modules/government-programmes/models/` — programme, organisation, beneficiary and application aggregates.

Do not treat funding-request records as approval by government, receipt of funds, disbursement, settlement or ledger posting.

## 4. Identify why legacy SACCO onboarding stays unavailable

1. `frontend/src/pages/onboarding/SaccoRegistration.jsx` — legacy registration presentation; not mounted as canonical institution onboarding.
2. `frontend/src/pages/onboarding/OnboardingDashboard.jsx` — legacy dashboard; not mounted.
3. `frontend/src/pages/onboarding/OnboardingAPI.js` — legacy API assumptions; do not expose directly.
4. `scripts/tests/sacco-registration-privacy-contract.test.mjs` and `scripts/tests/sacco-vsla-onboarding-contract.test.mjs` — source contracts protecting the current disabled/unmounted boundary.

Required before exposing registration: canonical institution application/draft, tenant provisioning, document access, consent, approval, role mapping, audit and financial account configuration, all proven against a database and browser journey.

## 5. Verify official branding and dashboard themes

1. `branding/TITECH_ORGANIZATION_PROFILE.json` — product/entity identity, ERN, owner-supplied company contacts and postal correspondence details.
2. `branding/BRAND_MANIFEST.json` and `branding/TITECH_OFFICIAL_THEME.json` — canonical palette/theme contract.
3. `branding/official/` and `branding/generated/` — supplied logo/brand assets.
4. `frontend/src/branding/brand.js` and `brand.css` — shared frontend brand source.
5. `frontend/src/branding/official-theme.css`, `themeTokens.js`, `theme.js` and `dashboard-theme.css` — semantic tokens and light/dark runtime shared across dashboards.
6. `scripts/official-theme-audit.mjs` — the 88-file CSS / 17-dashboard static contract.

The audit is a source-level theme contract, not rendered screenshot verification.

## 6. Understand startup and hosting boundaries

1. Root `package.json`: `start` delegates to `start:backend`; `dev` invokes `scripts/dev.mjs`.
2. `backend/package.json`: production `start` runs `node ... server.js`; `dev` runs nodemon.
3. `backend/server.js`: thin canonical production entrypoint.
4. `backend/bootstrap/ApplicationBootstrap.js`: bootstrap ownership.
5. `scripts/dev.mjs`: starts backend and frontend development processes together.
6. `docs/deployment/RENDER_NODE_WEB_SERVICE_REMEDIATION.md`: Render build/start/health guidance.
7. `scripts/render-deploy-contract-gate.mjs`: static deployment contract checks.
8. `frontend/vercel.json` and `frontend/api/[...path].js`: static frontend hosting and bounded server-side API proxy contract.

Do not change Render Start Command to `npm run dev`; the existing `npm start` contract intentionally launches the API server only.

## 7. Production verification sequence

After a supported Node/npm runtime and dependencies are available, run the repository's safe installer, full check/test/build chain, isolated MongoDB replica-set and Redis integrations, authenticated browser journeys, two-tenant adversarial tests, provider sandbox simulation and deployment verification. Capture actual Render settings/logs, deployed SHA, health/readiness and authenticated browser evidence before marking any release gate complete.
