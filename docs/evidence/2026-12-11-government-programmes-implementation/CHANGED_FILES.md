# Step-by-step changed-file discovery

Source archive SHA-256: `6011b42797d807308df9f438248f58856a37e0084027a758c12c0298d9a945ca`.
Compared 4498 source files with 4546 working-tree files: **15 modified, 49 added, 0 missing**.

This is an exact content comparison against the supplied ZIP, not a Git diff. The ZIP did not contain `.git`; no branch/commit comparison or remote push is asserted. See `changed-files.json` for per-file SHA-256 values.

## Discovery and review sequence

1. `backend/modules/government-programmes/` — inspect policy validation, four strict Mongoose aggregates, tenant-scoped service operations, controller, route and unit tests.
2. `backend/routes/index.js` and `backend/middleware/platformPermissions.js` — verify the module is mounted through the existing authentication/tenant middleware and uses action-level permission checks.
3. `frontend/src/routes/AppRoutes.jsx`, `frontend/src/navigation/navigationRegistry.js`, and `frontend/src/pages/government-programmes/` — review the protected feature route, role-aware navigation and responsive workspace.
4. `backend/.env*.example` and `frontend/.env*.example` — confirm all new programme/approval feature flags default to false.
5. `package.json` and `scripts/government-programme-contract-gate.mjs` — review the native test and source-contract regression hooks.
6. `docs/government-programmes/` — review the baseline, PDM/Emyooga specifications, programme policies, PRF/seed-capital workflows, integration boundaries and remaining blockers.
7. `docs/evidence/2026-12-11-government-programmes-implementation/` — review raw logs, source ZIP baseline, JSON test results, release gates and changed-file hashes.
8. The five root platform-truth/report files contain a dated append-only progress update; historical reports were not overwritten.

## Backend route, permission and feature-flag integration

- `backend/.env.example`
- `backend/.env.production.example`
- `backend/middleware/platformPermissions.js`
- `backend/modules/government-programmes/governmentProgramme.controller.js`
- `backend/modules/government-programmes/governmentProgramme.policy.js`
- `backend/modules/government-programmes/governmentProgramme.routes.js`
- `backend/modules/government-programmes/governmentProgramme.service.js`
- `backend/modules/government-programmes/models/GovernmentProgramme.js`
- `backend/modules/government-programmes/models/ProgrammeApplication.js`
- `backend/modules/government-programmes/models/ProgrammeBeneficiary.js`
- `backend/modules/government-programmes/models/ProgrammeOrganisation.js`
- `backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs`
- `backend/routes/index.js`

## Frontend route, navigation and dashboard

- `frontend/.env.example`
- `frontend/.env.production.example`
- `frontend/src/navigation/navigationRegistry.js`
- `frontend/src/pages/government-programmes/GovernmentProgrammesPage.css`
- `frontend/src/pages/government-programmes/GovernmentProgrammesPage.jsx`
- `frontend/src/routes/AppRoutes.jsx`

## Root package and regression gate

- `package.json`
- `scripts/government-programme-contract-gate.mjs`
- `scripts/tests/navigation-routes-contract.test.mjs`

## Government-programme documentation

- `docs/government-programmes/API_REFERENCE.md`
- `docs/government-programmes/BASELINE_ASSESSMENT.md`
- `docs/government-programmes/BENEFICIARY_AND_HOUSEHOLD_MODEL.md`
- `docs/government-programmes/DATABASE_MIGRATION_REGISTER.md`
- `docs/government-programmes/DEPLOYMENT_AND_OPERATIONS_RUNBOOK.md`
- `docs/government-programmes/E2E_TEST_RESULTS.md`
- `docs/government-programmes/E2E_TEST_STRATEGY.md`
- `docs/government-programmes/EMYOOGA_IMPLEMENTATION_SPECIFICATION.md`
- `docs/government-programmes/EMYOOGA_SEED_CAPITAL_WORKFLOW.md`
- `docs/government-programmes/FINAL_IMPLEMENTATION_REPORT.md`
- `docs/government-programmes/GOVERNMENT_INTEROPERABILITY_SPECIFICATION.md`
- `docs/government-programmes/IMPLEMENTATION_GAP_REGISTER.md`
- `docs/government-programmes/OFFLINE_FIELD_OPERATIONS.md`
- `docs/government-programmes/PDM_IMPLEMENTATION_SPECIFICATION.md`
- `docs/government-programmes/PRF_FINANCIAL_WORKFLOW.md`
- `docs/government-programmes/PROGRAMME_ENGINE_ARCHITECTURE.md`
- `docs/government-programmes/PROGRAMME_POLICY_CONFIGURATION.md`
- `docs/government-programmes/README.md`
- `docs/government-programmes/SACCO_AND_ASSOCIATION_LIFECYCLE.md`
- `docs/government-programmes/SCOPE_COMPLETENESS_MATRIX.md`
- `docs/government-programmes/SECURITY_AND_DATA_PROTECTION.md`

## Dated evidence package

- `docs/evidence/2026-12-11-government-programmes-implementation/BASELINE.md`
- `docs/evidence/2026-12-11-government-programmes-implementation/CHANGED_FILES.md`
- `docs/evidence/2026-12-11-government-programmes-implementation/README.md`
- `docs/evidence/2026-12-11-government-programmes-implementation/RELEASE_DECISION.md`
- `docs/evidence/2026-12-11-government-programmes-implementation/TEST_RESULTS.md`
- `docs/evidence/2026-12-11-government-programmes-implementation/baseline.json`
- `docs/evidence/2026-12-11-government-programmes-implementation/changed-files.json`
- `docs/evidence/2026-12-11-government-programmes-implementation/logs/backend-node-check.log`
- `docs/evidence/2026-12-11-government-programmes-implementation/logs/final-verification.log`
- `docs/evidence/2026-12-11-government-programmes-implementation/release-gates.json`
- `docs/evidence/2026-12-11-government-programmes-implementation/test-results.json`
- `docs/evidence/2026-12-11-government-programmes-implementation/zero-byte-inventory.json`

## Canonical project records

- `README.md`
- `TITECH_IMPLEMENTATION_INVENTORY.md`
- `TITECH_PLATFORM_TRUTH.md`
- `TITech_EXECUTION_CHANGED_FILES.md`
- `TITech_EXECUTION_REPORT.md`

## Files intentionally not changed

- No baseline zero-byte files were bulk-deleted or populated. The regression gate confirms the 201 historical empty paths are unchanged and there are zero new unreviewed empty files.
- No official circular-logo asset, nine-colour palette source, semantic-theme token contract, theme bootstrap, authentication authority, JWT/HttpOnly refresh-cookie design, ledger, payment-provider authority or Redis namespace was replaced.
- No dependency lockfile was regenerated for script-only changes.
- The source ZIP had one filename containing a narrow no-break space; the exact original Unicode path was restored in the working tree. No uploaded source file is missing.
