# 25 December 2026 — supplied screenshot references and theme contract revalidation

The five user-supplied dashboard/flow images are retained under `docs/evidence/2026-12-25-platform-remediation/references/`. They are layout/acceptance references only; sample metrics, currencies, user names and other product branding are not TITech operational data.

The current official theme audit passes 25/25 checks: 97 non-brand frontend CSS files scanned, zero hard-coded official palette occurrences, all 17 dashboard theme contracts present, and explicit dark-mode selectors in 35 stylesheets. The source already wires the official `Community Finance. Stronger Together.` tagline and supplied LinkedIn group through the shared footer.

Theme contract coverage is not operational dashboard completion. Authenticated role-by-role browser E2E, real API/database data, responsive visual acceptance and all authorized actions remain **NOT RUN / NOT VERIFIED** in this execution. See `docs/evidence/2026-12-25-platform-remediation/DASHBOARD_AND_CAPABILITY_STATUS.md` and `TEST_RESULTS.md`.

---

# 24 December 2026 — dashboard inventory verification note

The source inventory is preserved, but its route/component/theme entries must not be interpreted as completed operational dashboards. The current official theme audit passes across 97 non-brand CSS files and all 17 dashboard/theme contracts. These contracts verify token-based styling hooks; they are not 17 authenticated dashboard browser journeys. Authenticated role-by-role Playwright E2E remains NOT RUN in this execution. Current source-backed capability status and explicit outstanding proof are in `docs/evidence/2026-12-24-owner-directed-remediation/DASHBOARD_AND_CAPABILITY_STATUS.md`.

The `SaccoRegistration.jsx` and `OnboardingDashboard.jsx` source components remain unmounted pending end-to-end proof of canonical KYB, approval, tenant provisioning, RBAC, member consent and financial-account mapping. Do not mount them solely to make registration routes visible.

---

# TITech Community Capital dashboard and workspace inventory — 22 December 2026

**Status:** Source-level inventory started; complete role-aware runtime inventory NOT VERIFIED.  
**Theme source:** `branding/TITECH_OFFICIAL_THEME.json` and `frontend/src/branding/dashboard-theme.css`.

## Confirmed named theme roots/workspaces

| Surface | Theme contract | Source evidence | Browser E2E |
|---|---|---|---|
| Main dashboard | `.dashboard-page` | Shared dashboard theme stylesheet | NOT RUN |
| Platform administration | `.admin-dashboard` | Shared dashboard theme stylesheet; Admin routes/navigation | NOT RUN |
| Risk dashboard | `.risk-dashboard` | Shared dashboard theme stylesheet | NOT RUN |
| Executive dashboard | `.executive-dashboard` | Shared dashboard theme stylesheet | NOT RUN |
| Agriculture dashboard | `.agriculture-page` | Agriculture page and stylesheet | NOT RUN |
| Institution onboarding | `.onboarding-dashboard` | Existing onboarding page/CSS; old SaccoRegistration and OnboardingDashboard require route/call-graph review | NOT RUN |
| Inclusive refugee/host-community workspace | `.titech-inclusive-page` | `InclusiveOnboardingPage.jsx/.css` | NOT RUN |
| Commercial billing | `.titech-billing-page` | Billing dashboard page/CSS | NOT RUN |
| BankConnect operations | `.bankconnect-page` | BankConnect page/CSS and route registry | NOT RUN |
| MindCare | Public informational page; no separate clinical dashboard contract verified | `MindCarePage.jsx/.css` | NOT RUN |
| UbuntuFloat | Capability-gated workspace | `UbuntuFloatPage.jsx/.css` | NOT RUN |

The audit additionally checks participant cards, consent panels, billing metrics, BankConnect metrics, billing sections, BankConnect tables, keyboard focus and explicit dark-mode behavior. Those are theme contract surfaces, not independent dashboards.

## Module names identified for discovery

The current source/navigation includes general Dashboard, Platform Admin/Administration Centre, risk, executive, agriculture, inclusive onboarding, billing, BankConnect, MindCare, UbuntuFloat and public/institutional service discovery. Other modules such as group/member management, education finance, government programmes, payroll, retirement support, meetings, TITechChat, payments, finance, reports and support have route/page/source footprints; this document does not assert that each is a fully operational dashboard.

## Discovery procedure for a full inventory

1. Enumerate `frontend/src/routes/AppRoutes.jsx` and the canonical `frontend/src/navigation/navigationRegistry.js`.
2. Resolve lazy imports to actual page components and route protection.
3. Map each page to backend API endpoints and feature flags.
4. Map each endpoint to RBAC action, tenant context and persisted service.
5. Confirm actual data hooks/empty/error/loading states.
6. Execute authenticated Playwright for every role and each viewport.
7. Verify theme/contrast/focus in both explicit themes.
8. Record only executed journeys as E2E verified.

Current official theme audit: **PASS** for 9-colour palette, 97 CSS files and 17 theme contracts. Browser rendering/accessibility for all workspaces remains NOT TESTED.
