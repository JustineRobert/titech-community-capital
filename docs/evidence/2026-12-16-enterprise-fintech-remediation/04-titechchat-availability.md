# 04 — TITechChat availability and messaging assessment

## Existing server-owned boundary

`backend/modules/chat/chat.routes.js` exposes an authenticated `/status` route. The parent canonical API registry applies authentication and tenant authorization. `/status` resolves operational state through `backend/modules/chat/chatAvailability.js`; actual conversations/messages remain behind the existing server route and service boundaries. The release flag `TITECH_CHAT_ENABLED` remains server-owned and currently fail-closed.

## Changes applied

- Added reason codes for the existing statuses `DISABLED`, `DEPENDENCY_UNAVAILABLE`, `DEGRADED` and `AVAILABLE`.
- Added `retryable` and `retryAfterMs` values so a permanent release-gate closure is distinguishable from transient dependency trouble.
- Added explicit capability declarations. Group messaging and private attachments remain `false` in every state; direct messaging is only advertised when persistence and Socket.IO are ready.
- Updated `/chat` UI to hide retry for a non-retryable `DISABLED` state and explain that a server-controlled release setting requires administrator action.
- Added a shared in-flight request in `frontend/src/services/chatService.js`. Concurrent Dashboard and Chat availability lookups share a single pending request, but a result is not cached across later requests, avoiding stale data after a user/tenant/policy change.
- Updated Dashboard to use the canonical Chat availability service rather than issuing a second independent status call.
- Updated `scripts/chat-production-gate.mjs` so it validates the shared status service architecture rather than hard-coding a direct Axios call in the Dashboard.

## Current Chat source gate

The rerun produced **17 PASS / 2 BLOCKED**. The blockers are:

1. `redis-socket-adapter`: the canonical Socket.IO server does not configure `@socket.io/redis-adapter` and distributed multi-instance delivery is unproven.
2. `multi-user-browser-e2e`: no authenticated two-user Playwright evidence verifies persistence, delivery, read/unread state, refresh/reconnection and cross-tenant denial.

The static Chat gate has no Dashboard shortcut blocker after the shared status service was wired. It remains a source gate, not runtime proof.

## Not enabled / not proven

- The Chat server release flag remains disabled. This update does not enable it.
- No Chat API call or socket connection was made to a running app.
- No two-user conversation, real-time acknowledgement, durable-message reload, unread-state update, session revocation or multi-instance Redis delivery was tested.
- Group conversations and private attachments remain disabled.
- No production role/tenant release configuration was altered.

**Release decision for TITechChat:** BLOCKED. Keep disabled until Redis/distribution requirements and real authenticated browser E2E are completed and independently assessed.
