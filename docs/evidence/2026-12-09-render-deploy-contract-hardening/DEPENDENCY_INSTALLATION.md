# Dependency installation

## Source findings

- Three independent package roots exist: repository root, `backend/`, and `frontend/`.
- Three `package-lock.json` files are present (npm lockfile version 3).
- `npm run install:all` invokes `scripts/safe-install.mjs`, which checks runtime/process policy and executes `npm ci` sequentially for root, backend and frontend.
- The Render hosted-build policy requires the inline `TITECH_HOSTED_BUILD=1` value plus a Render-provided environment marker to skip only the local port-listener inspection on an isolated hosted worker.

## Actual execution

- `npm ci`: NOT RUN, because current Node/npm versions are below the declared strict engine contract.
- No `node_modules` directory was supplied or created.
- Backend ESM build check reports missing `pino` because backend dependencies are not installed.
- Frontend Vite executable is absent; the earlier unmodified build reproduction reported `vite: not found` / exit 127.

## Safe next command

On Node `24.15.0+` and npm `11+`, first verify a clean and protected workspace, then run:

```bash
npm run install:all
npm run check
npm run test:ci
npm run build
```

For Render, use the explicit hosted Build Command shown in `RENDER_CONFIGURATION.md`. Do not run broad `npm install`, regenerate lockfiles or bypass the supported runtime/process gates just to make the build proceed.
