# TITechChat architecture

## Canonical flow

`Authenticated TITech user → persisted identity/session validation → trusted tenant middleware → Chat route → Chat domain service → Conversation/Message/MessageAudit models → MongoDB transaction → canonical Socket.IO server → tenant-scoped conversation room`

## Existing authorities reused

- Frontend router and `ProtectedRoute` / `ProtectedLayout` in `frontend/src/routes/AppRoutes.jsx`.
- Shared authenticated HTTP client in `frontend/src/services/api.js`.
- Canonical Express route registry in `backend/routes/index.js`.
- `backend/middleware/auth.js` and `backend/middleware/tenantMiddleware.js`.
- Existing Mongoose models: `backend/models/Conversation.js`, `Message.js`, `MessageAudit.js`, and `User.js`.
- Existing Socket.IO bootstrap path: `backend/bootstrap/ApplicationBootstrap.js` → `backend/services/socket.js`.
- Existing canonical tenant-scoped room handler: `backend/sockets/chatSocket.js`.

## Boundaries

- The browser never supplies trusted tenant identity, role, sender identity or room authorization.
- The server loads the conversation by tenant, current participant, active status and deletion state.
- Message reads and writes always constrain tenant and conversation; message creation derives sender from the authenticated principal.
- Direct-message peer lookup is restricted to active users in the caller's tenant.
- Socket room names are constructed server-side as `titech:chat:<tenant>:<conversation>`.
- REST is the only message-writing path. A socket event cannot create or post a message.
- Chat has no dependency on the financial transaction or ledger write path.

## Transaction requirements

Message creation, conversation activity/unread counters and the associated `MessageAudit` record are committed together using MongoDB transactions. A deployment without transaction support receives an unavailable response; it is not silently downgraded to non-atomic writes. The new idempotency index migration performs duplicate preflight and never alters existing message records. The migration has not been run in this workspace.

## Multi-instance requirement

The canonical Socket.IO instance is reused, but the Redis adapter is not installed/configured in this repository snapshot. Cross-instance fan-out is therefore **not verified**. Do not claim multi-instance delivery until the approved adapter and Redis pub/sub configuration are added, tested across two app instances and included in the deployment contract.
