# Runtime compatibility

Repository runtime contract:

- `.nvmrc`: `24.15.0`
- `.node-version`: `24.15.0`
- Root/backend/frontend manifests: Node `>=24.15.0`, npm `>=11.0.0`
- `.npmrc`: `engine-strict=true`

Observed execution environment:

- Node `v22.16.0`
- npm `10.9.2`

The supported-runtime gate correctly returned `BLOCKED` (exit 1) for both version mismatches. No downgrade was made. A clean dependency install was not attempted under an unsupported runtime.

Run verification under Node 24.15.0 and npm 11 or newer, then install each package location using the committed lockfiles and the canonical safe-install workflow.
