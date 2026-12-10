# TITechChat deployment runbook

## Current status

Chat is fail-closed by default. The supplied repository ZIP does not include Git metadata, installed dependencies, database credentials, Redis credentials or Render/Vercel dashboard access. No deployment was performed by this remediation.

## Pre-deployment requirements

1. Use a verified Git checkout and a review branch based on current remote `main`.
2. Use the repository-supported Node.js `>=24.15.0` and npm `>=11.0.0` runtime.
3. Install deterministically from the committed lockfiles.
4. Review the Chat index migration and run it only against an approved non-production replica set after duplicate preflight.
5. Add and configure the approved Socket.IO Redis adapter and pub/sub clients; do not enable multi-instance service until tested.
6. Configure backend `TITECH_CHAT_ENABLED=true` and frontend `VITE_TITECH_CHAT_ENABLED=true` only in the controlled environment intended for Chat testing.
7. Configure trusted frontend origins and WebSocket CORS under the existing deployment contract.
8. Run API tests, real MongoDB transaction tests, Redis tests, multi-user browser E2E and security abuse tests.
9. Review logs, rate limits, privacy/retention and operational alerts.

## Health and rollback

Verify `/api/v1/health` and `/api/v1/ready` using the platform's existing semantics. Confirm database transaction readiness and Redis availability separately. Identify the deployed Git SHA and run protected endpoint/tenant-isolation smoke tests after deployment.

Rollback: disable both Chat flags first, then revert only the reviewed Chat code change through the normal Git deployment process. Do not drop the idempotency index automatically; its migration intentionally blocks destructive rollback because doing so removes duplicate protection.
