# TITechChat — API integration reference

**Assessment date:** 14 December 2026  
**Base path:** `/api/v1/chat`  
**Authentication:** Existing TITech authenticated session/token contract  
**Tenant context:** Resolved by canonical server middleware

## Route mounting

The route is registered in `backend/routes/index.js` at `/api/v1/chat` behind `authenticate` and `tenantAuthorization`. Do not mount a second Chat router or bypass these middleware functions.

## Endpoint inventory

The following endpoint families are registered in `backend/modules/chat/chat.routes.js`. The exact payload schema and response models are defined by that route module and `backend/modules/chat/chat.service.js`.

| Method | Relative path | Permission / condition | Purpose |
|---|---|---|---|
| GET | `/status` | `chat:discover`; available while the operational feature flag is off | Safe enabled/disabled service status |
| GET | `/conversations` | Operational flag + `chat:read` | List active conversations for the authenticated tenant participant |
| POST | `/conversations` | Operational flag + `chat:read` + `chat:send` | Create supported direct conversation; non-DM types are rejected |
| GET | `/conversations/:conversationId` | Operational flag + `chat:read` + membership | Retrieve one authorized conversation |
| GET | `/conversations/:conversationId/messages` | Operational flag + `chat:read` + membership | Retrieve paginated conversation messages |
| POST | `/conversations/:conversationId/messages` | Operational flag + `chat:read` + `chat:send` + membership | Persist a message with request idempotency controls |
| POST | `/conversations/:conversationId/read` | Operational flag + `chat:read` + membership | Update the participant read state |
| GET | `/conversations/:conversationId/search` | Operational flag + `chat:read` + conversation membership | Search within the authorized conversation scope |
| PATCH | `/messages/:messageId` | Operational flag + `chat:read` + `chat:send` + message ownership/policy | Edit an eligible message |
| DELETE | `/messages/:messageId` | Operational flag + `chat:read` + `chat:send` + message ownership/policy | Delete an eligible message subject to service policy |

## Failure semantics

- `503 CHAT_DISABLED`: the operational release gate is closed.
- `401 AUTH_REQUIRED`: authentication is absent/invalid.
- `403 PERMISSION_DENIED`: the action permission is missing.
- Conversation membership/resource failures are returned without disclosing another tenant's resource existence.
- A failed request must not be shown as delivered or read.

## Socket events

The current canonical Socket.IO handler supports authorized `room:join`, `room:leave`, `typing:start` and `typing:stop` events. Room joins are checked by the server against tenant and conversation membership. Typing is ephemeral. Message creation remains REST/service-backed; socket presence or a room join is not proof of message persistence. Do not document an event as delivered/read unless the server implementation and test evidence prove that exact state.

## Client adapter

`frontend/src/services/chatApi.js` uses the shared TITech API client. Idempotency keys are sent through the existing request header/payload contract. Authentication and refresh behavior remain owned by the shared API client.

## Important limitations

This API reference documents source routes, not a currently enabled public production API. `TITECH_CHAT_ENABLED` remains fail-closed by default. Redis adapter distribution and real multi-user browser tests remain blockers. Group creation, attachments, dashboard unread aggregation and notification delivery are not declared complete.
