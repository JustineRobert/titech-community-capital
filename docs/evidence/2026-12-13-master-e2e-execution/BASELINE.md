# Repository baseline — 13 December 2026

## Source provenance

- Input archive: `titech-community-capital-main.zip`
- SHA-256 of exact uploaded input ZIP: `4119a110b0e89da9b1587b765e50e72ffaa980385f5fb43dd655b2e741bc75f8`
- ZIP entries: **5,334**
- ZIP comment: `(empty)`
- ZIP comment is Git metadata: **No**
- `.git` metadata present: **false**
- Working copy: extracted archive at the supplied path; not a Git checkout.
- Branch, `HEAD`, ancestry and working-tree status: **NOT ESTABLISHED**.
- No GitHub commit, push, PR, merge or deployment is claimed.

## Runtime and services

- Observed Node.js: `v22.16.0`
- Observed npm: `10.9.2`
- Declared requirement in root/backend/frontend manifests: Node `>=24.15.0`, npm `>=11.0.0`.
- Root/backend/frontend `node_modules`: absent.
- MongoDB replica-set test service: not established.
- Redis test service: not established.
- Browser E2E runtime: not established; Chromium presence alone does not establish a running app or authenticated browser suite.
- Render dashboard/log access: not available.
- Provider sandbox credentials/settlement: not supplied or exercised.

## Public GitHub comparison

The live public `main` source was inspected through its raw source paths on 13 December 2026. The fetched `frontend/src/navigation/navigationRegistry.js` still declares `VITE_GOVERNMENT_PROGRAMMES_ENABLED` on the programme menu record, and the fetched `frontend/src/routes/AppRoutes.jsx` still redirects `/programmes` to the dashboard when that frontend flag is disabled. The uploaded archive instead contains the discovery/operations separation documented in this evidence package. This is a content comparison only: the exact immutable remote commit SHA could not be retrieved, and `git ls-remote` failed in the execution container because it could not resolve `github.com`.

- Public source: https://raw.githubusercontent.com/JustineRobert/titech-community-capital/main/frontend/src/navigation/navigationRegistry.js
- Public source: https://raw.githubusercontent.com/JustineRobert/titech-community-capital/main/frontend/src/routes/AppRoutes.jsx
- Remote `main` SHA: **NOT ESTABLISHED**.
- Archive-local changes are not pushed or merged.

## Live application

- Vercel homepage returned the JavaScript-required application shell to a non-browser fetch. This does not prove authenticated application execution.
- Render `/api/v1/health` and `/api/v1/ready` could not be fetched through the available web route; no service health conclusion is drawn.
- Render service configuration, deployed SHA and logs remain unverified.
