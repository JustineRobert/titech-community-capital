# TITech Community Capital — 29 November 2026 change set

## Source preservation

The delivered source was extracted from the user-provided ZIP into an isolated work directory. The archive has no `.git` metadata. No existing files were deleted, no production data was accessed, no database migrations were run, and no commit, push or deployment was made.

## New files

| File | Purpose |
|---|---|
| `frontend/src/pages/mindcare/MindCarePage.jsx` | Public informational MindCare landing page; no health-data form or API call |
| `frontend/src/pages/mindcare/MindCarePage.css` | Responsive styling using shared TITech theme tokens |
| `backend/modules/mindcare/mindcare.featureFlags.js` | Fail-closed capability/approval policy; production approval cannot be switched on here |
| `backend/tests/unit/mindcare/mindcare.featureFlags.test.mjs` | Native tests for capability and approval gating |
| `scripts/tests/mindcare-discovery-contract.test.mjs` | Native contract tests for public discovery, privacy boundaries and theme contract |
| `docs/mindcare/MINDCARE_IMPLEMENTATION_STATUS.md` | MindCare implemented-scope and activation-gate record |

## Modified files

| File | Change |
|---|---|
| `frontend/src/routes/AppRoutes.jsx` | Adds public `/mindcare` route through the canonical router and layout |
| `frontend/src/navigation/navigationRegistry.js` | Adds MindCare to the canonical public product/service discovery catalogue |
| `frontend/src/components/Navbar.jsx` | Registers the existing Lucide `HeartPulse` icon used by the new discovery item |
| `backend/.env.example` | Documents MindCare capability and approval flags, all `false` by default |
| `package.json` | Adds `test:mindcare` and includes it in `test:ci`; package dependencies are unchanged |
| `scripts/tests/navigation-routes-contract.test.mjs` | Adds MindCare route-registration assertion |
| `scripts/tests/navigation-registry-contract.test.mjs` | Adds MindCare discovery expectations |
| `scripts/tests/navbar-discovery-contract.test.mjs` | Updates the expected public service catalogue and asserts the MindCare route |
| `README.md` | Adds dated current execution summary |
| `TITECH_PLATFORM_TRUTH.md` | Adds latest archive-local implementation and readiness status |

## No changes made to financial authorities

No authentication/refresh-token implementation, RBAC permission model, tenant resolver, Redis namespace, payment provider, payment orchestration, canonical ledger, member balance, reconciliation engine, audit authority, billing write operation, or insurance underwriting/coverage decision authority was modified. Existing billing remains read-only. Existing insurance partner workflows and their gates were revalidated, not represented as live insurer integrations.
