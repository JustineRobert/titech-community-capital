# Render configuration and deployment verification

Render service ID and URL below are supplied by the owner. Dashboard configuration is not directly accessible in this execution.

| Setting | Repository contract / current evidence | Status |
|---|---|---|
| Service | `titech-community-capital`, `srv-dc29fsetlv9c73cnja6g` | Owner-supplied |
| Branch | `main` | Owner-supplied; remote commit not verified |
| Root directory | Repository root | Documented contract; dashboard not inspected |
| Build command | `TITECH_HOSTED_BUILD=1 npm run install:all && npm run build` | Documented contract; not dashboard verified |
| Start command | `npm start` | Static source gate confirms production script delegates to backend start |
| Health check | `/api/v1/health` | Registered/documented; live request not verified |
| API readiness | `/api/v1/ready` | Registered; live request not verified |
| Frontend hosting | Separate Vercel static deployment and server-only API bridge | Static configuration check passes; live Vercel not tested |

The Render deployment contract gate passed all 31 static checks. This verifies repository files and script contracts, not the Render dashboard or deployed process.

Direct HTTP probes for `/`, `/api/v1/health`, and `/api/v1/ready` could not resolve `titech-community-capital.onrender.com` (curl exit 6). The DNS failure is an execution-environment access limitation, not a service-health conclusion.

**Required owner/Render action:** inspect the complete failed deployment log and dashboard settings, record the exact built SHA, verify the effective Node/npm versions, root directory, build/start commands, `PORT`, environment variables and health-check path, then redeploy the verified commit through the authorized pipeline.
