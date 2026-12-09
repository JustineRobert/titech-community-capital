# Repository baseline — 9 December 2026 archive-local execution

## Source provenance

- Input: user-uploaded `titech-community-capital-main.zip`.
- SHA-256: `eac662dd7ca7a60f61d309f74fefd26bdad664009aa16e9d094074b1317603c1`.
- ZIP integrity: extracted successfully; no `.git` directory is included.
- Regular file entries in the uploaded ZIP: 4,460. The updated archive contains 4,502 files after this increment (42 added; 10 original files modified).
- Zero-byte files: 201.
- Node modules directories: 0.
- Git branch, HEAD, staged/unstaged changes, untracked files, remotes and branch ancestry: not available from this archive.
- The ZIP comment is empty. Archive file hashes must not be represented as Git commit hashes.

## Toolchain and execution constraints

| Item | Observed | Repository requirement | Result |
|---|---|---|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| Root dependencies | not installed | root lockfile | unavailable |
| Backend dependencies | not installed | backend lockfile | unavailable |
| Frontend dependencies | not installed | frontend lockfile | unavailable |
| Vite executable | not found | frontend build | unavailable |
| MongoDB executable | not available | integration environment | not run |
| Redis executable | not available | integration environment | not run |
| Docker executable | not available | container validation | not run |
| Browser binary | Chromium present | browser automation plus app dependencies | no browser E2E run |

No dependency installation was attempted with the unsupported Node/npm version. No production `.env`, live credential or customer data was added.

## Canonical paths inspected

- Root package and runtime: `package.json`, `.nvmrc`, `.npmrc`.
- Backend package and entry point: `backend/package.json`, `backend/server.js`, `backend/bootstrap/ApplicationBootstrap.js`, `backend/bootstrap/server.js`.
- API route registration and health: `backend/routes/index.js`.
- Installer and runtime gate: `scripts/safe-install.mjs`, `scripts/setup.sh`, `scripts/titech-supported-runtime-gate.mjs`.
- Brand identity: `frontend/src/branding/brand.js`, official profile/manifest and shared contact source.
- Frontend themes: `frontend/src/branding/theme.js`, `official-theme.css`, `brand.css`, `dashboard-theme.css`, `themeTokens.js`.
- Frontend route registry: `frontend/src/routes/AppRoutes.jsx` and `frontend/src/routes/routeConfig.js`.
- Existing deployment intent: `docs/deployment/VERCEL_CONFIGURATION.md` and the new Render deployment contract.
- Zero-byte controls: `scripts/config/zero-byte-baseline.json`, `scripts/zero-byte-regression-gate.mjs`.

## Key findings

1. Root `start` selected the development orchestrator; it now selects the canonical backend production script.
2. Root `build` previously only invoked the frontend build; it now performs backend build validation and then frontend Vite build.
3. The repository has three committed npm lockfiles and the installer installs root, backend and frontend sequentially.
4. The installer previously invoked POSIX `ss -ltnp` for local process discovery. An explicitly gated hosted-build mode now avoids that local-only port inspection on an isolated hosted build worker while preserving the local process guard.
5. The current Render service dashboard, exact build/start commands, full failing log, deployed SHA and service state are not present in the archive and were not remotely modified.
6. The inspected backend route registry does not mount `frontend/dist` as a React SPA. The existing deployment documentation places the Vite frontend on Vercel and the API behind a backend origin.
7. The official product identity, organization profile, contacts, tagline, circular logo and nine-colour light/dark design-token system already exist and pass their source gates; they were preserved rather than duplicated or recolored.
8. The legacy SACCO registration/onboarding page and legacy backend onboarding route remain unmounted. Existing project evidence says they require consolidation against canonical tenant, RBAC, consent, draft-storage and ledger-account contracts before activation.
