# Dependency installation

No root/backend/frontend `node_modules` directories were present in the source archive. The environment runtime is below the engine contract, so `npm ci` was not executed. This avoids an unsupported or non-reproducible installation attempt.

The root and package lockfiles were present and the Render deployment contract gate verified all three package lock/runtime declarations, plus the documented safe-install script contract. This is a static inspection only; it is not a successful installation.

Install only after the environment has Node >=24.15.0 and npm >=11.0.0. Use the repository's lockfile-driven `npm ci` sequence via `scripts/safe-install.mjs`/`npm run install:all`; do not use `npm install` to rewrite lockfiles or float package versions.
