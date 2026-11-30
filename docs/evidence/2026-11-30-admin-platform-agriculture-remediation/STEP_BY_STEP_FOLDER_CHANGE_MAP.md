# TITech 30 November 2026 — Step-by-Step Folder and File Change Map

The exact complete file delta is in `CHANGED_FILES.md`. This guide groups the work in the order it was applied.

## 1. Frontend routing and platform entry

- `frontend/src/routes/AppRoutes.jsx` — added `/platform` to the existing protected route constants and route tree; `/platform/billing` remains a separate route.
- `frontend/src/pages/platform/PlatformHomePage.jsx` — added a new Platform Home based on the canonical navigation registry and current user roles.
- `frontend/src/pages/platform/PlatformHomePage.css` — added responsive styling using existing TITech semantic theme tokens.
- `frontend/src/navigation/navigationRegistry.js` — added internal service discovery metadata for registered platform destinations, including billing/admin and members/savings/loans/transactions/reports. Internal-only entries are not added to the public discovery list.

## 2. Agriculture backend data truth

- `backend/modules/agriculture/services/agriculture.service.js` — added a fixed allowlist of canonical Agriculture resource models and a tenant-scoped `countResource()` query.
- `backend/modules/agriculture/controllers/agriculture.controller.js` — returns `data`, `total` and the bounded `limit`; the previous list payload remains compatible.

## 3. Agriculture frontend accuracy and resilience

- `frontend/src/pages/agriculture/AgricultureDashboard.jsx` — uses server totals for KPIs, presents missing totals as unavailable, derives service status from API responses, aborts superseded requests and shows the last successful synchronization time.
- `frontend/src/pages/agriculture/AgricultureDashboard.css` — adds API status and sync presentation, with theme tokens and responsive behavior.

## 4. Regression tests and CI registration

- `scripts/tests/platform-home-route-contract.test.mjs` — new tests for root route registration, role-filtered discovery and official brand identity.
- `scripts/tests/agriculture-dashboard-contract.test.mjs` — new tests for full resource counts and truthful availability states.
- `scripts/tests/navigation-routes-contract.test.mjs` — expanded route/nav contract to validate the new internal destinations.
- `package.json` — added `test:platform-home` and `test:agriculture-dashboard-contract`; inserted both into the root `test:ci` chain.

## 5. Governance and architecture reporting

- `docs/administration/` — current control-plane architecture, capability and RBAC matrices, resource lifecycle policies, API contract, security assessment, E2E plan, execution report and file register.
- `docs/platform/` — Platform Home route/discovery architecture and route verification report.
- `docs/agriculture/` — baseline, file discovery, architecture map, gap register, API matrix, E2E acceptance, implementation/verification, database, security, finance, provider and production readiness reports.
- `docs/evidence/2026-11-30-admin-platform-agriculture-remediation/` — test logs, quality gate logs, master-gate machine reports, complete file manifest and this folder guide.

## 6. Platform-truth records refreshed

- `README.md`
- `TITECH_PLATFORM_TRUTH.md`
- `TITECH_IMPLEMENTATION_INVENTORY.md`
- `TITech_EXECUTION_REPORT.md`
- `TITech_EXECUTION_CHANGED_FILES.md`

Historical entries were retained below the new dated update; old reports remain historical evidence, not active brand instructions.

## 7. Generated gate outputs

- `reports/official-theme-audit.json`
- `reports/official-company-contact-gate.json`
- `reports/rbac-security-gate.json`
- `reports/runtime-import-audit.json`
- `reports/titech-enterprise-master-gate.json`

No existing application or financial source was deleted or renamed. No database migration, provider transaction, push or deployment was performed.
