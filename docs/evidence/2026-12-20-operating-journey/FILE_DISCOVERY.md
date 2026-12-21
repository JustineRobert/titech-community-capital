# Step-by-step discovery and change path

1. **Find the active entry point:** `frontend/src/pages/platform/PlatformHomePage.jsx` is the existing Platform Home composition. The current auth context and `getNavigationItems(Boolean(user), roles)` were retained; no substitute landing route or navigation registry was introduced.
2. **Find the localization authority:** `frontend/src/i18n/resources.js` composes the existing `en`, `sw`, `fr` and `ar` bundles from `frontend/src/i18n/locales/<locale>/*.json`. The change adds one `journey` namespace to this authority.
3. **Add the page component:** `frontend/src/components/operating-journey/OperatingJourney.jsx` renders six ordered steps using `useI18n`, the canonical text direction and accessible section/list semantics. It makes no network or write calls.
4. **Add component styling:** `frontend/src/components/operating-journey/OperatingJourney.css` consumes the established global semantic tokens (surface, text, border, brand accent, success state and shadow), uses logical layout properties, and covers narrow screens and reduced motion. It adds no palette or theme variables.
5. **Localize all copy:** add `journey.json` under each of the four current locale directories. English is canonical; Kiswahili/French/Arabic have complete structural strings but remain subject to human review.
6. **Wire it into the current Platform Home:** import and place `<OperatingJourney />` in the existing page composition, after the introductory hero.
7. **Protect the contracts:** add `scripts/operating-journey-contract.test.mjs`; update the locale namespace inventory in `scripts/i18n-core.test.mjs`; add the home integration contract in `scripts/tests/platform-home-route-contract.test.mjs`; register the suite in root `package.json` and `test:ci`.
8. **Record evidence:** update `TITECH_PLATFORM_TRUTH.md`, add the dated evidence folder and root change report, and store output JSON files produced by the theme, brand, contact, RBAC and localization audits.

**Scope note:** this increment styles the new Platform Home workflow and confirms the shared 17-dashboard theme contract by audit. It does not redesign or visually re-accept every dashboard; full per-dashboard browser testing was not available.

---

# File-by-file change discovery

## Added application and test files

- `frontend/src/components/operating-journey/OperatingJourney.jsx` — six-stage semantic component using the current `useI18n` provider and current document direction.
- `frontend/src/components/operating-journey/OperatingJourney.css` — tokenized light/dark semantic CSS, logical layout properties, mobile breakpoint and reduced-motion behavior.
- `frontend/src/i18n/locales/en/journey.json` — English canonical namespace strings.
- `frontend/src/i18n/locales/sw/journey.json` — Kiswahili strings, draft pending human review.
- `frontend/src/i18n/locales/fr/journey.json` — French strings, draft pending human review.
- `frontend/src/i18n/locales/ar/journey.json` — Arabic strings, draft pending human and RTL visual review.
- `scripts/operating-journey-contract.test.mjs` — five node:test contract checks.

## Modified integration files

- `frontend/src/pages/platform/PlatformHomePage.jsx` — imported and mounted the component in the existing Platform Home experience.
- `frontend/src/i18n/resources.js` — imports the four journey namespaces and adds them to existing locale bundles; no new i18n runtime.
- `scripts/i18n-core.test.mjs` — extends exact expected namespace registry to include `journey`.
- `scripts/tests/platform-home-route-contract.test.mjs` — adds route/home integration assertion and directional display assertion.
- `package.json` — declares `test:operating-journey`, and executes it as part of `test:ci`.
- `TITECH_PLATFORM_TRUTH.md` — prepends this date's bounded increment, evidence and release caveats.
- `reports/i18n-coverage-2026-12-20.json` — generated i18n coverage report from executed gate.
- `reports/official-company-contact-gate.json` — generated company-contact gate evidence.
- `reports/official-theme-audit.json` — generated centralized theme audit evidence.
- `reports/rbac-security-gate.json` — generated RBAC security-gate evidence.
- `reports/titech-brand-gate.json` — generated organization/brand gate evidence.

## Preserved authoritative files (not changed by this increment)

- Brand/legal identity: `branding/TITECH_ORGANIZATION_PROFILE.json`, `branding/TITECH_OFFICIAL_THEME.json`, `branding/BRAND_MANIFEST.json`.
- Frontend theme: `frontend/src/branding/brand.js`, `frontend/src/branding/theme.js`, `frontend/src/branding/official-theme.css`, `frontend/src/branding/officialContacts.js`.
- Existing app route/navigation registry, auth, RBAC, tenant, Redis, JWT, payment orchestration, ledger, reconciliation, audit, and payroll/MindCare/UbuntuFloat domain authorities.

No existing file was deleted. No legacy routes were mounted. The CSV manifest lists 25 added/modified paths relative to the input archive; it excludes its own self-referential checksum row.
