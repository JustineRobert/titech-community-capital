# Repository baseline and provenance

## Supplied input

- Uploaded archive: `titech-community-capital-main.zip`
- SHA-256: `63d1364abd4c4db7f11c006cbef61a3e308682844773f833099c384569304391`
- ZIP comment: `6e0d9d3b8960d066c273fc54b322557f93615358` (metadata only; not verified as a Git SHA)
- Regular files in source archive: 4,460
- `.git` directory: absent
- Root/backend/frontend `node_modules`: absent
- Source archive contains root, backend and frontend package manifests/lockfiles.

Because the archive has no Git object database or refs, the local Git branch, `HEAD`, `origin/main`, working-tree status, ancestry and deployed commit cannot be verified. No remote repository operation is claimed.

## Runtime observed in the execution environment

| Tool | Observed | Repository requirement | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | Below minimum |
| npm | `10.9.2` | `>=11.0.0` | Below minimum |

The root `.nvmrc` and `.node-version` both pin `24.15.0`; root, backend and frontend package manifests declare the required engines. The runtime gate is operating as configured and blocks the full `npm run check` sequence before other dependency-dependent steps.

## Source archive contents inspected

- `branding/BRAND_MANIFEST.json`
- `branding/TITECH_OFFICIAL_THEME.json`
- `branding/TITECH_ORGANIZATION_PROFILE.json`
- `frontend/src/branding/brand.js`
- `frontend/src/branding/official-theme.css`
- `frontend/src/branding/theme.js`
- `frontend/src/branding/themeTokens.js`
- `frontend/src/branding/dashboard-theme.css`
- `frontend/src/components/Footer.jsx` and `Footer.css`
- `frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.jsx` and CSS
- `frontend/src/routes/AppRoutes.jsx`
- `backend/routes/index.js`
- `backend/modules/identity-onboarding/`
- `backend/modules/refugee-partners/`
- `backend/modules/insurance/`
- Relevant inclusive onboarding, organization, theme, deployment, financial and RBAC gates/tests
- Existing 9 December release and onboarding evidence

## Archive-local integrity

The original narrow no-break space in `frontend/public/images/independent Circular Seal.png` was retained exactly as it appears in the ZIP entry. No source file was deleted as part of this update. The exact byte-level file delta is recorded in `CHANGE_MANIFEST.csv` (the manifest does not list its own checksum because that would be self-referential).
