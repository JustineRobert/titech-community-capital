# TITech Community Capital — Render Node Web Service deployment contract

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Financial principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Target service supplied by owner:** `srv-dc29fsetlv9c73cnja6g`  
**Target branch supplied by owner:** `main`

## Purpose and evidence boundary

This document corrects the repository-side production command contract for the existing Render Node web service. It does not assert that the Render dashboard, deploy history, service settings, secrets, build logs or deployed commit were accessed or changed. Those values require authorized service access.

The repository is a multi-package project with independent root, backend and frontend lockfiles. A root-only dependency installation does not install the `vite` executable from `frontend/package-lock.json`. The root production build therefore must follow the complete installation step. The backend build command now executes the existing `check:bootstrap` contract (syntax validation plus ESM bootstrap-module imports) before the Vite production build; it is not a print-only success placeholder.

## Apply to the existing Render service

In the existing service's **Settings → Build & Deploy**, verify/apply the following values after checking that the service is linked to the expected repository and branch:

| Setting | Intended value | Reason |
|---|---|---|
| Runtime | Node | Matches the Express backend. |
| Branch | `main` | Owner-supplied target; verify in the dashboard. |
| Root Directory | repository root (blank/default) | Root, backend and frontend package manifests are all required. |
| Node version | `24.15.0` or a supported 24.x version | Must satisfy all three manifests. The committed `.node-version` and `.nvmrc` are aligned at `24.15.0`. |
| Build Command | `TITECH_HOSTED_BUILD=1 npm run install:all && npm run build` | Installs all three lockfiles, then runs backend build validation and the Vite production build. |
| Start Command | `npm start` | Starts only the canonical production backend. |
| Health Check Path | `/api/v1/health` | This route is registered by the canonical backend route registry and is a lightweight health endpoint. |
| Pre-Deploy Command | none until a separately reviewed migration is required | Avoid automatic/destructive database migration during ordinary deploy. |

Render's `NODE_VERSION` dashboard variable takes precedence over `.node-version`, `.nvmrc` and `package.json`. Remove or correct an older override if it selects Node 22. The repository's runtime gate rejects Node below `24.15.0` or npm below `11.0.0`.

`TITECH_HOSTED_BUILD=1` is an explicit installer opt-in, not a general local-development setting. Keep it as an inline assignment in the Render Build Command (`TITECH_HOSTED_BUILD=1 npm run install:all`); do not add it as a persistent service-wide environment variable. The installer skips local listening-port inspection only when this marker is combined with Render's `RENDER=true` or non-empty `RENDER_SERVICE_ID` marker. Generic `CI=true` and `GITHUB_ACTIONS=true` do not qualify, because a runner may be self-hosted and share processes with other workloads. Local installs retain the original port/process inspection and never terminate a process automatically.

## Frontend and backend topology

The repository documents a Vercel frontend under `frontend/`, including `frontend/vercel.json`, the Vite output directory `frontend/dist` and a server-side API bridge. The inspected canonical backend route registry does not serve the Vite `dist` directory as a React SPA. Accordingly:

- Treat the Render Node web service as the backend/API service unless a separately designed and tested static-serving integration is introduced.
- Keep the frontend on the configured Vercel project with root directory `frontend`, Vite build and output directory `dist`, as documented in `VERCEL_CONFIGURATION.md`.
- Set the Vercel server-side `TITECH_API_ORIGIN` to the verified HTTPS origin of the Render backend; never expose backend secrets through `VITE_*` variables.
- Verify REST and Socket.IO/WebSocket connectivity separately. The existing Vercel API bridge does not proxy Socket.IO/WebSocket traffic.
- Do not claim the Render service's `/` root is the React application. The current backend route registry provides the API/health surface; the browser frontend is a separate deployment responsibility.

## First successful Preview/deploy verification

After applying the settings, retain the Render deploy log and verify these items against the exact deployed SHA:

1. Render checks out the expected `main` commit.
2. Render selects Node 24.x and npm 11 or newer.
3. The build log reports the explicit hosted-build process-guard mode.
4. Root, backend and frontend `npm ci` steps all complete from their committed lockfiles.
5. The backend `check:bootstrap` build step completes (source syntax and ESM bootstrap imports).
6. `vite build` completes and emits `frontend/dist`.
7. The start phase invokes `npm start`, which delegates to `npm run start:backend`.
8. The process binds to `0.0.0.0` and Render's assigned `PORT`.
9. `/api/v1/health` returns a successful JSON response, and `/api/v1/ready` reports actual readiness (503 when mandatory dependencies are unavailable).
10. Vercel Preview pages, same-origin API bridge, login, refresh-cookie and logout behavior are verified separately.

A green build does not prove MongoDB replica-set transactions, Redis recovery, browser E2E, provider settlement, financial correctness in a live database, or production authorization.

## Exit-status-127 diagnostic

The uploaded repository contains a root build script that runs backend `check:bootstrap` validation followed by frontend Vite build. In the supplied execution environment, the backend build step was previously only a success-message placeholder; the current source now executes `check:bootstrap`. The frontend `vite build` then failed with `sh: 1: vite: not found` and exit status `127`, because the frontend dependencies were not installed in this workspace. This reproduces a concrete missing-executable path that can cause status 127 if a hosted build runs the frontend build without first installing the frontend package.

It does **not** prove that this was the exact historical Render failure. The Render build command, complete log and failing phase were not supplied through an authorized Render connection. The hosted `ss` process-inspection portability issue was also hardened by the explicit hosted-build mode, but the supplied logs do not establish that `ss` caused the reported Render error.

Do not use `|| true`, forced success codes, skipped checks or a downgraded Node version to hide a build failure.

## External source references

- Render Node version precedence and supported default: https://render.com/docs/node-version
- Render-provided `RENDER`, `RENDER_SERVICE_ID` and `RENDER_GIT_COMMIT` variables: https://render.com/docs/environment-variables
- Render Blueprint service build/start/health-check fields: https://render.com/docs/blueprint-spec
- Render deploy troubleshooting and missing-command guidance: https://render.com/docs/troubleshooting-deploys
