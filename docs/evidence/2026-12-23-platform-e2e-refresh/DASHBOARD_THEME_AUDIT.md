# Official branding, theme and dashboard audit

## Source of truth

The canonical source is `branding/TITECH_OFFICIAL_THEME.json`, cross-checked by `branding/BRAND_MANIFEST.json`, `frontend/src/branding/brand.js`, `frontend/src/branding/brand.css`, `frontend/src/branding/official-theme.css`, `frontend/src/branding/themeTokens.js`, `frontend/src/branding/theme.js` and the mobile token manifest.

| Official palette role | Hex value |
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

The official circular logo is declared by `branding/BRAND_MANIFEST.json`; the shared web usage points to the canonical generated transparent mark. No replacement logo or second design system was introduced.

## Rerun evidence

`node scripts/official-theme-audit.mjs` returned `PASS` on 23 December 2026:

- 97 non-brand frontend CSS files scanned.
- Zero official palette hex literals hard-coded in those non-brand CSS files.
- Zero official palette literals in inline script sources covered by the audit.
- All nine official palette values match the theme and brand manifests.
- Mobile tokens match the official palette.
- 17 theme contracts are present, with no missing contracts.
- 35 stylesheets define explicit dark-theme selectors bound to the explicit TITech theme contract.
- Deterministic light theme is the default; dark theme is an explicit user-selected mode.
- The canonical frontend bootstrap is wired to the shared theme authority.

The 17 contracts are dashboard roots, shared panels, metrics, tables, focus and dark-theme contracts. **They are not 17 independently browser-verified dashboards.** This is a static theme/token audit, not a screenshot, accessibility, contrast, responsive or business-workflow acceptance test.

## User-facing identity

- Product: **TITech Community Capital**.
- Registered organization: **TITECH CAPITAL - SMC LTD.**.
- Official tagline: **Community Finance. Stronger Together.**.
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**.
- The former “BUILD LESS. PROVE MORE.” tagline is not active product branding.

The contact/identity gates confirm the owner-supplied email, telephone, WhatsApp, LinkedIn group link and postal correspondence label are wired through the existing shared brand/contact source. Registry and certificate values remain owner-supplied and are not independently authenticated in this execution.

## What remains before enterprise visual acceptance

Run the supported Node 24.15.0/npm 11+ environment, install dependencies and execute authenticated Playwright coverage for every role-authorized dashboard on desktop/tablet/mobile, both light/dark modes, keyboard/screen-reader behavior, contrast, Arabic RTL and loading/empty/error/permission states. Do not replace the already passing centralized tokens with per-dashboard hard-coded colours.
