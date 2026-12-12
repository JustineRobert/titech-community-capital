# Deployment and Operations Runbook

## Source flags

Keep all of these false until approved isolated testing and independent readiness review:

- `TITECH_GOVERNMENT_PROGRAMMES_ENABLED=false`
- `TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED=false`
- `VITE_GOVERNMENT_PROGRAMMES_ENABLED=false`

The frontend flag controls route/navigation visibility; the backend flag protects the API. The external approval flag adds a separate activation control but does not independently authenticate a government authority. Use secret/config management; these flags are not credentials.

## Pre-deployment requirements

1. Work from an authenticated Git checkout and verify branch/SHA.
2. Use Node >=24.15.0 and npm >=11 as required by repository package manifests.
3. Run clean `npm ci` at root/backend/frontend per repository installation design.
4. Execute root check and CI tests plus new programme tests and contract gate.
5. Validate Mongoose index deployment on a transaction-capable non-production MongoDB.
6. Test canonical consent, audit, tenant context and role assignments.
7. Test route refresh and UI under both official themes.
8. Keep funding disbursement and ledger posting disabled.
9. Verify exact deployed SHA, health and readiness after deployment.

## Rollback

Disable `TITECH_GOVERNMENT_PROGRAMMES_ENABLED` and `VITE_GOVERNMENT_PROGRAMMES_ENABLED`, redeploy the previously verified release, preserve programme data and audit evidence, and investigate in read-only mode. Do not delete programme documents or indexes as an ad hoc rollback.
