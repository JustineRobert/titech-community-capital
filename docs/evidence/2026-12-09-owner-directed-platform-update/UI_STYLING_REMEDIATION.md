# UI styling and dashboard-theme verification

## Official theme contract

The supplied source already contains and passed the official TITech theme contract. The canonical palette is defined in `branding/TITECH_OFFICIAL_THEME.json` and `branding/BRAND_MANIFEST.json`:

| Semantic color | Hex |
|---|---|
| Deep blue | `#0030A0` |
| Electric blue | `#0058D8` |
| Bright blue | `#0066E8` |
| Cyan | `#00B8F8` |
| Africa green | `#008000` |
| Lime green | `#A8F000` |
| Gold yellow | `#F8D800` |
| Navy ink | `#082B67` |
| White | `#FFFFFF` |

The existing circular TITech logo remains canonical. `frontend/src/branding/theme.js`, `official-theme.css`, `brand.css`, `themeTokens.js` and `dashboard-theme.css` remain the shared web theme sources. `mobile/branding/titech-theme.tokens.json` remains the mobile token source.

## Executed static audit

`npm run audit:theme` completed with exit code 0 and reported PASS:

- All nine palette values match the official manifest and theme contract.
- Light and dark are explicit themes; light is the deterministic default.
- 87 non-brand frontend CSS files were scanned.
- 0 hard-coded official palette occurrences were found in those CSS files.
- 17 dashboard theme contracts were found; no dashboard root was reported missing.
- Chart fallback colors resolve through the centralized theme contract.
- Shared controls, surfaces, forms, tables, focus treatment and inclusive onboarding use semantic theme tokens.

`npm run test:dashboard-brand` passed 5/5 tests; `npm run test:admin-dashboard-contract` passed 9/9 tests; BankConnect styling contract passed within its 19/19 suite.

## File decisions

No new CSS palette, replacement design system or dashboard component was introduced. No CSS changes were necessary for the audited palette/theming contract because the existing implementation passed. This is a preservation and verification decision, not a claim that every dashboard has passed browser visual QA.

## Remaining visual proof

The Vite executable is not installed, so the production frontend could not be built or launched. Browser screenshots, desktop/tablet/mobile visual regression, keyboard walkthrough and WCAG 2.2 AA audit were not run. These remain required before visual acceptance or production release.
