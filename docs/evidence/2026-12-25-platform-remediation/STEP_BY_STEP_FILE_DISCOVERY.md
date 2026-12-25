# Step-by-step folder and file discovery

This map distinguishes files that were already implemented in the supplied archive from evidence files added in this delivery. A path's existence is not proof of a complete live workflow.

## 1. Product identity, organization and contacts

| Path | Purpose / discovery result |
|---|---|
| `branding/TITECH_ORGANIZATION_PROFILE.json` | Canonical legal/display identity, ERN, source provenance, owner-supplied contacts, LinkedIn group URL and `productionApproved: false`. |
| `branding/TITECH_OFFICIAL_THEME.json` | Canonical official nine-colour palette, semantic role map, light/dark policy and supported surfaces. |
| `branding/BRAND_MANIFEST.json` | Brand manifest and theme source contract. |
| `frontend/src/branding/brand.js` | Frontend brand, tagline, colors, organization contact source and LinkedIn group link. |
| `frontend/src/branding/officialContacts.js` | Shared runtime/legal contact record. |
| `frontend/src/components/Footer.jsx` | Shared application footer: official tagline, phone, WhatsApp, email, ERN with verification caveat, postal address, and a visible LinkedIn Group external link. |
| `frontend/src/components/Footer.css` | Footer styling through centralized semantic theme tokens, including the visible text-link treatment for LinkedIn. |
| `scripts/organization-profile-gate.mjs` | Organization identity and footer contract audit. |
| `scripts/official-company-contact-gate.mjs` | Contact, LinkedIn footer, legacy contact and obsolete-tagline gate. |

**Result:** the requested tagline is `Community Finance. Stronger Together.`; the active frontend contains no `BUILD LESS. PROVE MORE.` phrase. The LinkedIn group link is already wired in the shared footer with `target="_blank"` and `rel="noopener noreferrer"`.

## 2. Official colors and dashboard styling

| Path | Purpose / discovery result |
|---|---|
| `frontend/src/branding/themeTokens.js` | Canonical semantic design tokens. |
| `frontend/src/branding/theme.js` | Theme runtime contract. |
| `frontend/src/branding/official-theme.css` | Official light/dark theme implementation. |
| `frontend/src/branding/dashboard-theme.css` | Shared dashboard roots, surfaces, panels and interaction styles. |
| `frontend/src/branding/__tests__/theme.test.js` | Theme runtime tests. |
| `frontend/src/branding/__tests__/themeTokens.test.js` | Token tests. |
| `scripts/official-theme-audit.mjs` | Palette, CSS token, dark-mode and dashboard contract audit. |
| `docs/platform/DASHBOARD_INVENTORY.md` | Current source/theme/dashboard inventory and E2E distinction. |

The nine official colors are `#0030A0`, `#0058D8`, `#0066E8`, `#00B8F8`, `#008000`, `#A8F000`, `#F8D800`, `#082B67`, and `#FFFFFF`. The fresh static audit scanned 97 non-brand CSS files and found zero hard-coded official palette occurrences. All 17 dashboard theme contracts passed. This is source/static evidence, not browser visual acceptance.

## 3. Dashboard and route discovery

Start from:

- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/navigation/navigationRegistry.js`
- `frontend/src/App.jsx`
- `frontend/src/pages/`
- `frontend/src/styles/`
- `frontend/src/branding/dashboard-theme.css`

Trace each intended dashboard through navigation, route, mounted component, API client, backend route/controller/service/model, tenant scope, RBAC action, persisted database record and audit event. The 17 dashboard theme contracts do not imply 17 complete operational dashboards.

## 4. Financial workflow and proof harness

| Path | Purpose / discovery result |
|---|---|
| `tests/goldenMoneyPath/goldenMoneyPathService.contract.test.cjs` | Canonical financial workflow contract tests. |
| `scripts/golden-money-path-proof.mjs` | Dependency-free simulator/reference proof harness. |
| `reports/evidence/golden-money-path-proof.json` | Harness result and explicit no-real-provider/no-real-funds evidence. |
| `backend/modules/` | Existing payment, ledger, reconciliation, account and related finance authorities. |
| `scripts/financial-static-gate.mjs` | Static financial invariant gate. |

The supplied flow diagram is preserved under `references/`. The proof harness is a simulator/reference path: no provider call was made and no real money moved.

## 5. MindCare

- `frontend/src/pages/mindcare/MindCarePage.jsx`
- `frontend/src/pages/mindcare/MindCarePage.css`
- `backend/modules/mindcare/mindcare.featureFlags.js`
- `backend/tests/unit/mindcare/`
- `scripts/tests/mindcare-discovery-contract.test.mjs`

Focused source/policy tests pass 10/10. A production-authorized rehabilitation partner, appropriately authorized professionals/facilities, consented clinical-data governance, safeguarding, crisis escalation, privacy/retention controls and authenticated operational E2E remain required. Do not expose clinical data to ordinary financial tenants or use it for credit scoring.

## 6. UbuntuFloat

- `frontend/src/pages/ubuntu-float/UbuntuFloatPage.jsx`
- `frontend/src/pages/ubuntu-float/UbuntuFloatPage.css`
- `backend/modules/ubuntu-float/`
- `backend/tests/unit/ubuntu-float/`
- `scripts/createUbuntuFloatIndexes.js`

Focused source/policy tests pass 13/13. Agent registration/profile/position/capability foundations exist. Provider-verified identity/balances, authorized provider agreements and operations, float settlement/reconciliation and any licensed financing partner remain unproven. Agent-reported balances must not be mislabeled provider-confirmed.

## 7. Build, runtime and CI configuration

- `package.json`, `package-lock.json`
- `backend/package.json`, `backend/package-lock.json`
- `frontend/package.json`, `frontend/package-lock.json`
- `.nvmrc`, `.node-version`, `.npmrc`
- `.github/workflows/`

The repository pins Node `24.15.0` and npm `11+`. The runner used Node `22.16.0` and npm `10.9.2`; builds could not be completed because `pino` and `vite` were not installed.

## 8. Files updated in the source package

The supplied archive already contained the 25 December platform truth and evidence refresh. This packaging increment adds the following tracked-source edits:

- `frontend/src/components/Footer.jsx` — displays the LinkedIn destination as a visible **LinkedIn Group** link instead of an icon-only action.
- `frontend/src/components/Footer.css` — adds a semantic, responsive text-link treatment using the existing footer token system.
- `scripts/official-company-contact-gate.mjs` — asserts that the LinkedIn footer link has visible text and the expected styling hook.
- `reports/official-company-contact-gate.json` — regenerated after the nine-check contact gate passed.

No authentication, tenant, RBAC, payment, ledger, reconciliation, provider adapter, clinical workflow or dashboard business-logic code was changed in this packaging increment. The existing canonical dashboard theme system was preserved; this package does not claim that all dashboards are functionally complete or have passed browser E2E.
