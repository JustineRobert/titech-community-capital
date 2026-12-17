# Deployment and rollback runbook

## Current state

This is an archive-local source change. No Git commit, PR, Vercel deployment, Render deployment, provider configuration or production feature flag was changed. Deployed SHAs and live health were not verified.

## Safe rollout sequence

1. Fetch the authoritative GitHub `main` and compare it with this archive using a file-level diff; do not reset, force-push or overwrite remote user changes.
2. Apply the scoped patch to a feature branch based on the verified remote SHA.
3. Use Node `>=24.15.0` and npm `>=11.0.0`; install using the canonical lockfiles and project safe-install procedure.
4. Run syntax, focused unit/contract, full backend/frontend CI and production builds.
5. Provision isolated transaction-capable MongoDB and Redis. Compose offline services through the existing service container and prove readiness dependencies.
6. Run authenticated two-tenant/device browser E2E with synthetic records only.
7. Keep `TITECH_USSD_ENABLED=false`, provider allowlist empty, USSD transaction flag false, offline sync false and offline reconciliation false until provider/legal/security/institution gates are independently approved.
8. Deploy to staging only with authorized credentials; verify exact deployed SHA, backend API destination, readiness and rollback.
9. Obtain formal human release approval before any production activation.

## Rollback

- Disable the specific offline/USSD server feature flags immediately if a safe rollout has been approved and a defect is observed.
- Revert the scoped source commit through a reviewed PR; do not modify financial history or delete pending local events as a rollback shortcut.
- Preserve event/ledger/audit records and reconcile any already accepted server events before replaying or rolling back domain behavior.
- Rotate affected credentials only through the approved secret manager if a credential exposure is confirmed.

## External deployment evidence required

Capture the GitHub branch/PR/merge SHA, Vercel deployment ID/source SHA, Render deployment ID/source SHA, health/readiness responses, effective non-secret feature-flag states, logs/metrics, smoke-test output and rollback confirmation. Do not store secret values in this evidence package.
