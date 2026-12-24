# Dashboard and capability status — 24 December 2026

This status distinguishes route/component/theme/test source evidence from authenticated operational E2E. A route, component, test fixture or theme contract does not prove the full user workflow.

| Workspace from the owner’s target list | Source/contract evidence in this snapshot | What remains unproven |
|---|---|---|
| Member dashboard | Canonical member/dashboard page and route footprint; shared financial/account sources | Authenticated member-to-account browser flow, real account data, receipts/statements and cross-tenant denial |
| Platform Admin | Admin dashboard component, role route and admin dashboard contract tests | Browser E2E for KYB, approvals, tenant provisioning, user/role administration and audit views |
| Risk dashboard | `AdminRiskDashboard.jsx` and existing theme/source contract footprint | Governed risk inputs, explainable decision lifecycle, database persistence and role-specific browser E2E |
| Executive dashboard | `ExecutiveDashboard.jsx` and shared theme contract footprint | Authoritative query validation, period filtering, exports and cross-dashboard reconciliation in browser |
| Agriculture | `AgricultureDashboard.jsx`, source contract tests and theme coverage | Verified institution/farmer, transaction and provider settlement journeys |
| Institution onboarding | Inclusive onboarding routes/policy tests and institutional application foundations | Full KYB document verification, maker-checker approval, transactional tenant provisioning and administrator activation |
| Group workspace | Group presentation/navigation/policy contract tests | Distinct SACCO, VSLA, Chama, ROSCA and cooperative governance, contribution, cycle/rotation, accounting and close E2E |
| Commercial billing | Billing dashboard, authenticated tenant-bound GET-only billing read contract | Complete invoice/payment settlement, entitlement changes, billing write lifecycle and finance reconciliation |
| BankConnect | BankConnect route/page, source contracts and 19 focused tests | Actual bank statement upload/import, authorization, matching and independently reviewed reconciliation in browser |
| MindCare | Public informational page, feature gates and 10 discovery/policy tests | Licensed clinical/rehabilitation partner, safeguarding, consented operational case workflow and clinical governance |
| UbuntuFloat | Agent/profile/position/capability foundations and 13 focused tests | Provider-verified agent IDs and balances, contracts, real float reconciliation and any separately approved lending |
| USSD | Callback adapter/feature contracts and 10 tests | Shortcode/aggregator configuration, provider callbacks, Redis session recovery and operator UAT |
| Offline/device operations | Device/outbox/sync source contracts and owner tests | Encrypted browser outbox, device revocation, browser restart, Mongo-backed batch sync and conflict/replay E2E |
| TITechChat | Routed Chat, readiness gate and 13 Chat readiness tests | Redis Socket.IO distributed adapter and authenticated two-user persisted-message Playwright journey |

## Navigation and unmounted components

The canonical navigation registry and `AppRoutes.jsx` contain route and visibility contracts for the current product workspaces. Some service discovery items intentionally remain public while their operational controls require authentication and separate capability gates.

The legacy `frontend/src/pages/onboarding/SaccoRegistration.jsx` and `OnboardingDashboard.jsx` remain in the source but are not treated as completed institution KYB/tenant provisioning merely because their components exist. They were not forcibly mounted in this increment: doing so without confirming the canonical institution approval, tenant, RBAC, consent and financial-account services would create misleading operational UX.

## Theme coverage is not dashboard E2E

The 17 dashboard theme contracts verify token-based light/dark styling hooks. They do not equal 17 operational dashboards or 17 browser journeys. The complete browser E2E matrix remains **NOT RUN** in this environment because Vite/Vitest/Playwright/browser execution and authenticated backend data services were not available.
