# Administration and Platform Change Register — 30 November 2026

This register is the archive-to-worktree delta for the implementation increment, plus the documentation added for the current assessment. The original ZIP has no `.git` directory, so no Git diff/branch/commit claim is made.

## Application source changes

| Path | Change |
|---|---|
| `frontend/src/routes/AppRoutes.jsx` | Added canonical `/platform` route constant and lazy authenticated Platform Home route; existing `/platform/billing` guard retained |
| `frontend/src/pages/platform/PlatformHomePage.jsx` | New role-filtered Platform Home and service-discovery surface |
| `frontend/src/pages/platform/PlatformHomePage.css` | New responsive, theme-token-based styles |
| `frontend/src/navigation/navigationRegistry.js` | Added role-filtered platform discovery metadata for authorized existing destinations |
| `backend/modules/agriculture/services/agriculture.service.js` | Added resource allowlist and tenant-scoped complete count query |
| `backend/modules/agriculture/controllers/agriculture.controller.js` | Preserved bounded list while returning `total`/`limit` for dashboard KPI integrity |
| `frontend/src/pages/agriculture/AgricultureDashboard.jsx` | Removed false browser-network ONLINE claim and bounded-list counts; derives service status from API responses |
| `frontend/src/pages/agriculture/AgricultureDashboard.css` | Added responsive API status / sync presentation using theme tokens |
| `package.json` | Added Platform Home/Agriculture contract test scripts to `test:ci` |
| `scripts/tests/navigation-routes-contract.test.mjs` | Extended active route/destination contract coverage |
| `scripts/tests/platform-home-route-contract.test.mjs` | New Platform Home, guard and brand contract tests |
| `scripts/tests/agriculture-dashboard-contract.test.mjs` | New Agriculture KPI/status truth contract tests |

## Generated machine reports

- `reports/official-theme-audit.json`
- `reports/official-company-contact-gate.json`
- `reports/rbac-security-gate.json`

## Documentation added

- `docs/administration/` — architecture, capability/RBAC/lifecycle/API/security/E2E and changed-file reports.
- `docs/platform/` — route/discovery architecture and route verification report.
- `docs/agriculture/` — baseline, discovery, architecture, API/gap/acceptance, execution, security, financial and production-readiness records.
- `docs/evidence/2026-11-30-admin-platform-agriculture-remediation/` — command logs and execution summary.

## Deletions / renames

No existing source file was intentionally deleted or renamed. No migrations or production data were run.
