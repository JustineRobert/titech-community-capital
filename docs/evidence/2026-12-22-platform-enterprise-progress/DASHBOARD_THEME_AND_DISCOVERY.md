# Dashboard discovery, visibility and theme assessment

## Theme evidence

`node scripts/official-theme-audit.mjs` passes. The canonical theme contract is in `branding/TITECH_OFFICIAL_THEME.json`; it preserves the supplied TITech circular mark and nine-colour palette:

| Semantic role | Official colour |
|---|---|
| deepBlue | `#0030A0` |
| electricBlue | `#0058D8` |
| brightBlue | `#0066E8` |
| cyan | `#00B8F8` |
| africaGreen | `#008000` |
| limeGreen | `#A8F000` |
| goldYellow | `#F8D800` |
| navyInk | `#082B67` |
| white | `#FFFFFF` |

The audit observed 97 non-brand CSS files and no hard-coded official palette occurrences in those files; 35 stylesheets define explicit dark-theme selectors. The script verifies 17 theme contracts: 11 named dashboard/workspace roots or panels and six shared panel/metric/table/focus/dark-mode contracts. This is **not** a count of 17 independently browser-verified dashboards.

Default theme is deterministic light; dark is an explicit user-selected mode. Preserve semantic token use and avoid system-preference overrides that conflict with selected TITech theme.

## Theme contract entries

1. Main dashboard `.dashboard-page`
2. Platform admin dashboard `.admin-dashboard`
3. Risk dashboard `.risk-dashboard`
4. Executive dashboard `.executive-dashboard`
5. Agriculture dashboard `.agriculture-page`
6. Institution onboarding `.onboarding-dashboard`
7. Inclusive refugee/host-community workspace `.titech-inclusive-page`
8. Inclusive participant card `.titech-inclusive-card`
9. Inclusive review/consent panel `.titech-inclusive-review-panel`
10. Commercial billing workspace `.titech-billing-page`
11. BankConnect workspace `.bankconnect-page`
12. Billing metrics `.billing-metric`
13. BankConnect metrics `.bankconnect-metric`
14. Billing sections `.billing-section`
15. BankConnect table wrapper `.bankconnect-table-wrap`
16. Shared `focus-visible` keyboard focus treatment
17. Explicit `[data-theme="dark"]` support

## Discoverability and route evidence

- Canonical filtered navigation: `frontend/src/navigation/navigationRegistry.js`.
- Client routes: `frontend/src/routes/AppRoutes.jsx` (the current source includes MindCare `/mindcare`, UbuntuFloat `/ubuntu-float`, and inclusive onboarding `/inclusive-onboarding` route families).
- `frontend/src/components/Navbar.jsx` exposes desktop/mobile navigation and language selector.
- `scripts/test:navigation-groups` and `scripts/test:admin-dashboard-contract` passed; these verify route/menu contracts, not all permission/data/browser outcomes.
- The Platform Home operating journey is informational; it must not be interpreted as proof that every linked stage is operational.

## Remaining dashboard work

A complete role-by-role dashboard browser inventory still requires supported-runtime frontend install, live test fixtures, role accounts, Playwright and browser execution. This run therefore does not claim all dashboards are functionally verified. Every active dashboard still needs desktop/tablet/mobile, keyboard, accessibility, light/dark, loading/empty/error and real API state verification.
