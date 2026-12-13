# Exact changed-file inventory

**Comparison basis:** extracted working tree versus the exact uploaded `titech-community-capital-main.zip` (SHA-256 `4119a110b0e89da9b1587b765e50e72ffaa980385f5fb43dd655b2e741bc75f8`).

- Modified files: **5**
- Added files before this manifest: **38**
- Removed files: **0**
- Runtime application source files modified: **1**, comment-only; no business/runtime logic changed.
- Files removed: **none**.

This `CHANGED_FILES.md` file is itself an added evidence artifact and is not included in the pre-manifest added-file count above.

## Modified files

- `TITECH_PLATFORM_TRUTH.md` — Prepended dated execution reassessment with actual input archive hash, verified programme-discovery state, test summary and explicit blockers/release decision.
- `frontend/src/routes/routeConfig.js` — Comment-only correction: accurately describe the imported lazy() API so the static frontend runtime audit no longer misreads a comment as use of a global React namespace; no runtime behavior changed.
- `reports/official-company-contact-gate.json` — Refreshed generated timestamp/evidence output from the executed company-contact gate; gate remains PASS.
- `reports/official-theme-audit.json` — Refreshed generated timestamp/evidence output from the executed official theme audit; gate remains PASS.
- `reports/rbac-security-gate.json` — Refreshed generated timestamp/evidence output from the executed RBAC static gate; gate remains PASS.

## Added files

- `docs/evidence/2026-12-13-master-e2e-execution/BASELINE.md` — Repository provenance, runtime, public source comparison and live verification limitations.
- `docs/evidence/2026-12-13-master-e2e-execution/EXECUTION_REPORT.md` — Executive report and release classification.
- `docs/evidence/2026-12-13-master-e2e-execution/IMPLEMENTATION.md` — What is already implemented in the archive, the single current-turn source correction, and what intentionally remains unexposed.
- `docs/evidence/2026-12-13-master-e2e-execution/REMAINING_BLOCKERS.md` — Prioritized release-blocker register with closure evidence.
- `docs/evidence/2026-12-13-master-e2e-execution/STEP_BY_STEP_DISCOVERY.md` — Path-by-path repository discovery guide for routing, dashboards, programme module, backend, legacy onboarding, branding/themes and deployment.
- `docs/evidence/2026-12-13-master-e2e-execution/TEST_RESULTS.md` — Executed checks, actual outcomes, test-count qualifications and unrun E2E/infrastructure tests.
- `docs/evidence/2026-12-13-master-e2e-execution/baseline.json` — Machine-readable repository/runtime/source provenance.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/backend-build.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/company-contact-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/deployment-contract-tests.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/financial-static-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/frontend-build.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/frontend-runtime-audit-after.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/frontend-runtime-tests.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/full-install-guard.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/government-programme-static-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/government-programmes-tests.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/hosting-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/implementation-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/organization-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/rbac-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/render-contract-tests.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/render-static-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/root-test-ci.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/runtime-auth-browser-audit.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/runtime-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/runtime-import-audit.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/sacco-onboarding-contract-tests.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/syntax-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/theme-audit.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/logs/zero-byte-gate.log` — Captured output from the correspondingly named repository validation command, with an explanatory header.
- `docs/evidence/2026-12-13-master-e2e-execution/release-gates.json` — Machine-readable gate and release status.
- `docs/evidence/2026-12-13-master-e2e-execution/test-results.json` — Machine-readable validation result summary.
- `reports/frontend-runtime-audit.json` — Generated structured report from a repository assurance/audit command executed in this pass; see evidence logs and TEST_RESULTS.md.
- `reports/runtime-auth-browser-audit.json` — Generated structured report from a repository assurance/audit command executed in this pass; see evidence logs and TEST_RESULTS.md.
- `reports/runtime-import-audit.json` — Generated structured report from a repository assurance/audit command executed in this pass; see evidence logs and TEST_RESULTS.md.
- `reports/titech-hosting-gate.json` — Generated structured report from a repository assurance/audit command executed in this pass; see evidence logs and TEST_RESULTS.md.
- `reports/titech-implementation-gate-2026-10-02.json` — Generated structured report from a repository assurance/audit command executed in this pass; see evidence logs and TEST_RESULTS.md.

## Removed files

- None.

## Change boundaries

No package manifests, dependency lockfiles, database schemas, authentication code, payment providers, ledger services, tenant architecture, RBAC policy, deployment start commands, financial account mappings, feature-flag defaults or official theme definitions were changed.

The programme-discovery implementation was already present in the supplied archive. This execution re-tested it and documented its status; it did not create the full PDM/Emyooga operational lifecycles or claim their completion.
