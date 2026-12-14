# TITechChat — Operations and release runbook

**Assessment date:** 14 December 2026  
**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.

## Current operating status

TITechChat discovery is integrated, but the operational release flag must remain disabled until the production gate is clear. The `GET /api/v1/chat/status` endpoint reports the configured state without revealing secrets. The UI uses this endpoint to show an availability message rather than faking an inbox.

## Configuration

- `TITECH_CHAT_ENABLED` is the server-side operational capability flag.
- It must remain unset/false in development, staging and production until an authorized release decision.
- Do not use a Vite frontend variable as an authorization or activation mechanism.
- Socket.IO must continue using the single canonical backend server.
- Redis distribution requires the approved Redis connection, `@socket.io/redis-adapter`, adapter setup in the canonical socket bootstrap and failure/recovery tests. This adapter is not present in the supplied source snapshot.

## Readiness checks

Run from the repository root under the declared Node.js >=24.15.0 and npm >=11 runtime:

```bash
npm run test:chat:readiness
npm run chat:production-gate
npm run audit:theme
npm run audit:organization
npm run audit:contacts
```

`npm run chat:production-gate` is expected to return a nonzero exit while Redis adapter and multi-user browser evidence are missing. Do not change it to a warning or force a green result.

## Before enabling in a controlled environment

1. Configure Redis and add the Socket.IO Redis adapter through the current dependency/lockfile workflow.
2. Verify the adapter on two backend instances with two authenticated clients.
3. Verify that room membership checks remain active across both instances and during Redis outage/recovery.
4. Provision two isolated test tenants with independent users and conversations.
5. Execute real API integration tests against replica-set MongoDB and Redis.
6. Execute browser E2E for message create, real-time receive/reply, persistence after reload, read state, retry and logout/session expiry.
7. Execute cross-tenant ID substitution and room-join adversarial tests.
8. Verify the server readiness state and logs contain no message bodies or credentials.
9. Obtain independent security review and operational sign-off.
10. Re-run the Chat gate and retain evidence for the exact source commit.

## Failure handling

- `CHAT_DISABLED`: retain fail-closed behavior; do not retry message operations as though the service were available.
- `PERMISSION_DENIED`: direct the user to the institution administrator; do not grant permission through client code.
- MongoDB unavailable: do not emit a persisted/delivered success state.
- Redis unavailable: do not claim cross-instance real-time delivery; keep persisted HTTP state authoritative.
- Session expiration: use the shared TITech auth lifecycle; do not store tokens in localStorage or put them in socket URLs.
- Membership revoked: deny further conversation reads and room joins, and remove any stale active client access through the server's authorization lifecycle.

## Current blockers

1. Socket.IO Redis adapter dependency and adapter configuration are absent.
2. No committed real authenticated multi-user Playwright execution evidence exists.
3. MongoDB/Redis runtime integration and two-tenant adversarial verification were not executed in this workspace.
4. Unread badges/notification synchronization are not independently delivered/proven.
5. Group conversations and attachments remain outside the verified current scope.

The correct status remains **PARTIALLY COMPLETED — BLOCKED**. Do not set `productionApproved=true`.
