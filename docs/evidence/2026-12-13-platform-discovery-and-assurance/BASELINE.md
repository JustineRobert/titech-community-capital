# TITech Community Capital — 13 December 2026 baseline

## Source and provenance

- Supplied source archive: `titech-community-capital-main.zip`
- SHA-256 of the exact uploaded ZIP: `39757ed215f8fdbaca228e8389adbe3987ead647979b09e4d4ae640c79407158`
- ZIP comment: `642d2d70ab6b2cb882d0d341def084927b6b087e` (archive metadata only; not independently verified Git ancestry)
- Archive integrity: `unzip -t` completed without errors.
- Repository metadata: no `.git` directory; branch, local HEAD, ancestry and working-tree status cannot be established from this archive.
- Remote lookup: `git ls-remote https://github.com/JustineRobert/titech-community-capital.git refs/heads/main` failed because the execution environment could not resolve `github.com`. No remote `main` SHA is claimed.
- No GitHub push, PR, merge, Render dashboard action or deployment was performed.

## Runtime and available services

- Observed Node.js: `v22.16.0`.
- Observed npm: `10.9.2`.
- Declared repository requirement: Node.js `>=24.15.0`, npm `>=11.0.0`.
- Root, backend and frontend `node_modules` directories are absent.
- The safe installer correctly stops before installing because the runtime is unsupported.
- Chromium is present, but the frontend dependencies and running app are absent; browser E2E was not run.
- No MongoDB or Redis integration environment was established or exercised.
- Render settings, logs, deployed SHA, health/readiness and live service state were not accessible.

## Baseline observations

- The repository already has a canonical PDM/Emyooga workspace, URL-backed selection, tenant-scoped programme models, action-level backend permissions, policy/consent checks and non-posting funding-request records.
- The backend programme router remains guarded by `TITECH_GOVERNMENT_PROGRAMMES_ENABLED`, granular permissions and a second external-approval gate for programme activation.
- The frontend navigation item and `/programmes` route were also hidden by `VITE_GOVERNMENT_PROGRAMMES_ENABLED`; that coupled operational activation to basic discoverability.
- The legacy SACCO registration UI/API remains intentionally unmounted because its integration with canonical tenant, RBAC, consent, approval, document, draft and account-mapping controls is not demonstrated. It was not mounted as a shortcut.
- The official identity, nine-colour palette, theme tokens and 17 dashboard theme contracts were already present in the archive.
