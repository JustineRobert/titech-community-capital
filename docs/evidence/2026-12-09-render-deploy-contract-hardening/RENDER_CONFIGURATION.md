# Render configuration — existing service

**Service ID supplied by owner:** `srv-dc29fsetlv9c73cnja6g`  
**Service URL supplied by owner:** `https://titech-community-capital.onrender.com`  
**Branch supplied by owner:** `main`

These are owner-supplied identifiers, not independently verified service settings.

## Candidate values to verify in Render

| Setting | Repository-supported value | Verification status |
|---|---|---|
| Runtime | Node | Not remotely verified |
| Branch | `main` | Not remotely verified |
| Root Directory | repository root | Not remotely verified |
| Node version | `24.15.0` or supported newer 24.x | Runtime pin exists; dashboard value unverified |
| Build Command | `TITECH_HOSTED_BUILD=1 npm run install:all && npm run build` | Documented; dashboard value unverified |
| Start Command | `npm start` | Documented; dashboard value unverified |
| Health Check Path | `/api/v1/health` | Route registered; Render setting unverified |
| Pre-Deploy Command | none by default | Avoid automatic destructive migrations |

The build command first executes the root/backend/frontend guarded `npm ci` sequence, then the root backend+frontend build. Keep `TITECH_HOSTED_BUILD=1` inline in the Build Command. Its policy also requires Render's `RENDER=true` or `RENDER_SERVICE_ID` marker, so it does not disable the local process guard outside Render.

## Service topology

The current repository configuration separates the Render Express API from the Vercel React/Vite frontend. Vercel handles SPA fallback and `/api/*` proxying using server-only `TITECH_API_ORIGIN`. The API bridge does not proxy Socket.IO/WebSocket traffic; validate that channel separately. Do not state that the Render root URL displays the React SPA without implementing and testing a different topology.

## Verification checklist after dashboard access

1. Confirm GitHub repository and `main` branch linkage.
2. Confirm the exact root directory and all package manifests are available to the build.
3. Confirm `NODE_VERSION` is not overriding repository pins with Node 22.
4. Confirm the build log shows the explicit hosted-build mode.
5. Confirm root, backend and frontend `npm ci` complete.
6. Confirm backend `check:bootstrap` and Vite production build complete.
7. Confirm start uses `npm start` and the backend binds `0.0.0.0` with Render's `PORT`.
8. Confirm health and readiness response bodies on the deployed commit.
9. Verify Vercel frontend deployment, server-only API origin, authentication cookies, login, refresh and logout independently.
10. Record actual deployed commit SHA and retained Render logs.
