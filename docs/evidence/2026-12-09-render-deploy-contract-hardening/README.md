# TITech Community Capital — Render deployment-contract hardening

**Execution date:** 9 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Result

This archive-local increment strengthens the existing Render deployment contract and the Faith & Community Giving disabled-state response. It does not claim that the reported Render service has been remotely reconfigured, redeployed or verified.

Implemented:

- Replaced the backend's print-only build script with `npm run check:bootstrap`, which runs source syntax checks and ESM bootstrap imports.
- Added `scripts/render-deploy-contract-gate.mjs`, a dependency-free static validator of the root/backend/frontend package contracts, lockfiles, runtime pins, install/start/build commands, Render instructions, dynamic port binding, health/readiness route registration and separate Vercel frontend boundary.
- Added six positive/negative tests for the Render contract and connected the gate to the root `check` and `test:ci` scripts.
- Marked `CAPABILITY_DISABLED` responses as `retryable: false` without enabling Faith & Community Giving or changing its authorization boundary.
- Updated the Render remediation instructions and README runtime prerequisites.
- Restored the archive's exact U+202F filename for the official circular seal image; image bytes were not changed.

## Evidence snapshot

- Uploaded ZIP SHA-256: `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`.
- ZIP comment: `334edb8b793333e9825587843e718f26b512b641` (archive metadata only; **not** verified as a Git commit).
- The archive has no `.git` directory. Git branch, HEAD, remote ancestry, local staged/unstaged state and push status cannot be established from it.
- Node/npm available in this execution environment: `v22.16.0` / `10.9.2`; repository requirement: Node `>=24.15.0` / npm `>=11.0.0`.
- The static Render contract gate passes all 32 checks.
- The focused installer/deployment/Render contract test command passes 14/14 tests.
- Faith Giving policy, route and frontend contract tests pass 18/18, 4/4 and 4/4 respectively.
- The official theme, organization, contacts, zero-byte, financial static, RBAC, implementation, hosting and repository syntax gates pass. Details are in `TEST_RESULTS.md` and `logs/`.

## Build and CI outcome

A prior run against the uploaded source before this increment reproduced a local status-127 case: backend's old print-only build emitted a success message and the frontend build then failed with `vite: not found`, because frontend dependencies were absent. The backend build script is now substantive. Re-running the root build without installed backend dependencies now stops earlier at the bootstrap ESM import with `ERR_MODULE_NOT_FOUND: pino`. This is an accurate dependency failure, not a successful build.

`npm run check` is blocked by the supported-runtime gate because this execution environment is below the declared Node/npm versions. `npm run test:ci` executed 38 TAP summary blocks before stopping at backend Jest because `backend/node_modules/jest` is absent. Each completed TAP block reported zero failures and zero skips; suite overlap means their counts must not be added and presented as unique test coverage.

No `npm ci` was attempted under the unsupported runtime. MongoDB, Redis, browser E2E, live provider settlement and production startup were not verified.

## Render remediation still required

For the supplied Render Node service, verify the actual dashboard settings and full build log. The repository documents the candidate build command:

```bash
TITECH_HOSTED_BUILD=1 npm run install:all && npm run build
```

Use `npm start` as the production start command, Node `24.15.0` or a supported newer 24.x runtime, the repository root as the root directory, and `/api/v1/health` as the health-check path. The hosted-build opt-in is intentionally inline in the Build Command and is gated by Render's runtime marker. Do not add it as a permanent general environment variable.

The current source documents a split topology: Render hosts the backend/API; Vercel serves the Vite frontend and its same-origin API bridge. Do not assume that the Render service root is the React SPA.

The actual service settings, full Render log, latest deployment SHA and live health/readiness responses could not be verified in this execution environment. Exact historical exit-127 root cause therefore remains **UNCONFIRMED**.

## Release decision

**NOT READY.** `productionApproved=false` remains unchanged. Deployment configuration hardening and static contract proof are not equivalent to an operational deployment, financial UAT, regulatory authorization, insurer/partner certification or production approval.
