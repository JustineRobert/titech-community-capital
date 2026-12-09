# Root-cause analysis — Render exit 127 and Faith Giving 503

## A. Render exit status 127

### What is directly established

1. The source has independent root, backend and frontend package manifests and lockfiles.
2. The root `build` invokes the backend build and then the frontend Vite build.
3. The frontend build command is `vite build`; Vite is installed from the frontend lockfile, not by a root-only `npm ci`.
4. Before this increment, a local build against the archive with no installed dependencies returned `sh: 1: vite: not found` and exit 127 after the backend's old print-only build reported success.
5. The installer uses three sequential `npm ci` operations. Its POSIX process inspection may use `ss -ltnp`; the existing explicit hosted-build mode bypasses that local-only listener inspection only when `TITECH_HOSTED_BUILD=1` and a Render marker are both present.
6. The repository's Render instructions document `TITECH_HOSTED_BUILD=1 npm run install:all && npm run build` and `npm start`.

### What is not established

The exact command and first failing line from the reported Render deployment were not available. The actual Build Command, Root Directory, `NODE_VERSION`, environment, selected commit and deploy log were not obtained from Render. Therefore the historical exit-127 root cause is **not confirmed**. The missing Vite case is a reproduced local candidate, not proof of the remote incident's exact cause. A missing `ss` executable is another source portability issue guarded by the explicit Render mode, but the supplied evidence does not prove it caused the remote status 127.

### Corrective implementation in this increment

- Backend `build` now calls the existing `check:bootstrap` script rather than printing a success message.
- The new Render deployment-contract gate verifies manifests, lockfiles, runtime pins, production commands, hosted installer policy, Render documentation, host/port handling, health/readiness route registration and Vercel's separate frontend boundary.
- Negative tests simulate the missing/development start command, no-op backend build, omitted Render hosted-build opt-in, runtime/lockfile drift and broken dynamic port/readiness configuration.

### Required live verification

Obtain the full Render build log and compare the precise failing command, working directory, Node/npm versions and deployed commit against the source. Apply the documented build command only after confirming the service is attached to the intended repository and branch.

## B. Faith & Community Giving `GET /api/v1/faith-giving` 503

The authenticated management router is mounted at `/api/v1/faith-giving` behind authentication, tenant authorization and `requireCapabilityFlag('TITECH_FAITH_GIVING_ENABLED')`. The capability middleware returns HTTP 503 with `error.code=CAPABILITY_DISABLED` if the variable is not exactly `true`. The backend example configuration sets the flag to `false`, and an absent flag is also fail-closed. The disabled response now includes `error.retryable=false`.

Public campaign directory reads are mounted separately under `/api/v1/faith-giving/public` and do not use that management/write capability middleware. Campaign writes and pledge recording remain capability-gated, and they are not equivalent to collection, custody, settlement or ledger posting.

The campaign manager uses a ref guard for its initial load, and the UI translates `CAPABILITY_DISABLED` into a clear disabled message. This source-level behavior is intentional, not an instruction to turn the flag on.

The live Render environment variable value could not be obtained; source proves the semantics but not the currently deployed setting. If the reported 503s came from the authenticated campaign-manager GET, the default-disabled flag is the likely intended explanation. If the live flag is `true`, the actual response body and correlated backend error are needed to distinguish configuration, authorization and data-service failure.
