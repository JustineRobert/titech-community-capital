# TITech change discovery — 5 December 2026

This manifest compares files in the updated working tree against the user-supplied `titech-community-capital-main.zip` baseline. Nine existing source/test files differ from the ZIP baseline. Two evidence documents in this folder are new delivery documentation.

## 1. Changed existing files

| # | Path | Change | Why |
|---:|---|---|---|
| 1 | `frontend/src/pages/platform/PlatformHomePage.jsx` | Rebuilt Platform Home service discovery UI: authenticated role-filtered directory, search, category filtering, responsive service cards, meaningful empty state, official identity/contact footer and non-readiness caveats. | Deliver a useful Platform Home without invented services or data. |
| 2 | `frontend/src/pages/platform/PlatformHomePage.css` | Added responsive desktop/tablet/mobile layout and styling using existing TITech semantic theme tokens. | Align the page with the supplied service-discovery reference while preserving official themes. |
| 3 | `frontend/src/navigation/navigationRegistry.js` | Added the authenticated `Platform Home` navigation entry at `/platform` with the `Compass` icon. | Make the already-registered route discoverable through canonical navigation. |
| 4 | `frontend/src/layouts/AdminLayout.jsx` | Added `Compass` to the existing icon import and registry icon map. | Render the new registry entry without a second navigation system. |
| 5 | `frontend/src/pages/billing/BillingDashboardPage.jsx` | Removed duplicate header logo and added a Platform Home return link for the platform billing view. | Improve parent/child navigation while preserving read-only billing behaviour. |
| 6 | `frontend/src/pages/billing/BillingDashboardPage.css` | Added header action, home-link, responsive and visible-focus styling with official tokens. | Keep billing navigation consistent and keyboard accessible. |
| 7 | `scripts/tests/navigation-routes-contract.test.mjs` | Added `/platform` to the expected canonical navigation-to-router contract. | Detect future orphaned navigation destinations. |
| 8 | `scripts/tests/platform-home-route-contract.test.mjs` | Expanded assertions for service search/category UX, canonical registry usage, honest readiness copy and official contacts. | Guard the new service-discovery contract. |
| 9 | `scripts/billing-dashboard-contract.test.mjs` | Added a contract for the return path and continued absence of billing write actions; asserts a single header logo. | Protect the read-only billing boundary. |

## 2. New evidence documents

| Path | Purpose |
|---|---|
| `docs/evidence/2026-12-05-platform-home-dashboard/EXECUTION_REPORT.md` | Baseline, findings, implemented work, test outcomes, blockers and release decision. |
| `docs/evidence/2026-12-05-platform-home-dashboard/CHANGE_DISCOVERY.md` | This step-by-step changed-file manifest. |

## 3. No changes made

No backend models/controllers/routes, migrations, payment adapters, financial transaction logic, ledger entries, reconciliation logic, audit records, Redis configuration, JWT/refresh-cookie implementation, authorization middleware, environment secrets or user financial data were changed by this delivery.

No source files were deleted. No package manifests or lockfiles were changed. No duplicate `ApplicationV2`, `AuthV2`, `LedgerV2` or router authority was introduced.

## 4. Where to review the result

1. Open `frontend/src/pages/platform/PlatformHomePage.jsx` and its CSS for the new discovery experience.
2. Open `frontend/src/navigation/navigationRegistry.js` for the new menu item, then `frontend/src/layouts/AdminLayout.jsx` for icon rendering.
3. Open `frontend/src/pages/billing/BillingDashboardPage.jsx` and its CSS for the Platform Home return link.
4. Open the three test files listed above for the corresponding static contracts.
5. Read `EXECUTION_REPORT.md` for test evidence, blocked checks and the production-readiness decision.
