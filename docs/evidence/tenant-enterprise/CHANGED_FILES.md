# Tenant and shared-platform changed-file inventory

This inventory compares the edited source tree with the supplied ZIP snapshot. The ZIP has no Git metadata; paths are therefore verified by archive-to-worktree comparison rather than `git diff`.

## Tenant / authentication

| Path | Change | Purpose |
|---|---|---|
| `backend/controllers/authController.js` | Modified | Add persisted `tenantId` to authenticated profile and profile-update response DTOs. |
| `backend/tests/integration/auth.test.js` | Modified | Add a database-backed profile tenant-context assertion; test not run in this environment. |
| `frontend/src/pages/TenantGatewayPage.jsx` | Added | Protected server-context gateway; distinguishes linked context from no association and avoids a client-side tenant selector. |
| `frontend/src/pages/TenantGatewayPage.css` | Added | Responsive, theme-token-based styling for the gateway. |
| `frontend/src/pages/TenantJoinPage.jsx` | Modified | Handle known invitation errors and return successful joins to `/tenant` after auth refresh. |
| `frontend/src/routes/AppRoutes.jsx` | Modified | Register protected `/tenant`; preserve `/tenant/join`; add Finance parent/index/child nesting. |
| `frontend/src/routes/routeConfig.js` | Modified | Add route metadata and support React lazy/memo component references in metadata validation. |
| `frontend/src/navigation/navigationRegistry.js` | Modified | Add authenticated Institution destination and point Finance to `/finance`. |
| `frontend/src/security/rbacPolicy.js` | Modified | Route Finance Officer and Finance Auditor dashboard destinations to `/finance`. |

## Finance and shared dashboard shell

| Path | Change | Purpose |
|---|---|---|
| `frontend/src/pages/finance/FinanceOverviewPage.jsx` | Added | Real Finance landing page with the implemented Billing Operations destination and explicit read-only/financial-control boundaries; no fabricated KPIs. |
| `frontend/src/pages/finance/FinanceOverviewPage.css` | Added | Responsive Finance landing page using semantic light/dark theme tokens. |
| `frontend/src/layouts/AdminLayout.jsx` | Modified | Add the sidebar ID referenced by the existing menu toggle's `aria-controls`; import the existing Building2 icon. |
| `frontend/src/layouts/AdminLayout.css` | Modified | Restyle the shared authenticated shell using TITech semantic surface, text, border, active, primary and danger tokens; preserve dark mode and responsive layout. |

## Tests, gates and package entrypoint

| Path | Change | Purpose |
|---|---|---|
| `package.json` | Modified | Add `test:tenant-finance-contract` native Node test command. |
| `scripts/tenant-finance-route-contract.test.mjs` | Added | Six static source-contract tests for route hierarchy, auth context, invitation safeguards, theme and navigation. |
| `scripts/billing-dashboard-contract.test.mjs` | Modified | Assert the new `/finance` navigation destination and nested Finance child while retaining read-only billing contracts. |
| `scripts/billing-read-contract-gate.mjs` | Modified | Recognize the nested Finance route shape rather than requiring the former flat path declaration. |
| `scripts/tests/navigation-routes-contract.test.mjs` | Modified | Validate the `/finance` parent navigation route and nested child declaration; include `/tenant` in the mounted-route allowlist. |

## Evidence files added

- `docs/evidence/tenant-enterprise/BASELINE_ASSESSMENT.md`
- `docs/evidence/tenant-enterprise/IMPLEMENTATION_REPORT.md`
- `docs/evidence/tenant-enterprise/SECURITY_ASSESSMENT.md`
- `docs/evidence/tenant-enterprise/TENANT_E2E_TEST_REPORT.md`
- `docs/evidence/tenant-enterprise/PRODUCTION_READINESS.md`
- `docs/evidence/tenant-enterprise/CHANGED_FILES.md`
- `docs/evidence/tenant-enterprise/COMMAND_LOG.md`
- `docs/evidence/finance-enterprise/FINANCE_IMPLEMENTATION_REPORT.md`
- `docs/evidence/finance-enterprise/ROUTE_VERIFICATION.md`

## Generated reports

Static gate executions also created machine-readable reports under `reports/`, including the official theme, organization/contact, RBAC, hosting and master-gate summaries. Their generation time and content should be inspected before treating any as release evidence. The historical implementation report with a date embedded in its filename is not claimed as a current test result.

## Additional handoff documents and generated evidence

- `docs/evidence/tenant-enterprise/README.md` — evidence index.
- `docs/evidence/tenant-enterprise/EXECUTIVE_SUMMARY.md` — concise delivery summary and final classification.
- `reports/evidence/golden-money-path-proof.json` — generated golden money-path proof summary from the enterprise master gate.
- `reports/official-company-contact-gate.json` — generated contact validation output.
- `reports/official-theme-audit.json` — generated nine-colour theme audit output.
- `reports/rbac-security-gate.json` — generated RBAC gate output.
- `reports/runtime-import-audit.json` — generated runtime-import scan output; it lists 208 non-critical unresolved local-import candidates (zero marked critical), and is not represented as a clean import graph.
- `reports/titech-enterprise-master-gate.json` — generated enterprise readiness output with open gates.
- `reports/titech-hosting-gate.json` — generated hosting contract output.
- `reports/titech-implementation-gate-2026-10-02.json` — generated implementation gate output. The legacy date is embedded in the script's output filename; the JSON `generatedAt` field records this execution date.
