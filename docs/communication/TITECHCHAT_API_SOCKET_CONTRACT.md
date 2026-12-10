# TITechChat API and Socket.IO contract

All HTTP endpoints are mounted under `/api/v1/chat`, after canonical authentication and trusted tenant authorization. Each handler additionally checks the target conversation's tenant and participant membership.

| Method | Path | Purpose |
|---|---|---|
| GET | `/conversations` | List active conversations for the caller |
| POST | `/conversations` | Create/find one direct conversation with one active same-tenant peer; group creation is rejected |
| GET | `/conversations/:conversationId` | Read one authorized conversation |
| GET | `/conversations/:conversationId/messages` | Paginated authorized message history |
| POST | `/conversations/:conversationId/messages` | Persist a text message; requires `Idempotency-Key` or `clientMessageId` |
| POST | `/conversations/:conversationId/read` | Mark authorized conversation messages read |
| GET | `/conversations/:conversationId/search?q=...` | Search within an authorized conversation |
| PATCH | `/messages/:messageId` | Edit caller's own message |
| DELETE | `/messages/:messageId` | Soft-delete caller's own message |

## Request and response rules

- Identity, sender and tenant are server-derived.
- Message body is required, trimmed and limited to 5,000 characters.
- Idempotency keys are required and bounded; duplicate request identifiers cannot create a second message.
- A transaction-capable MongoDB deployment is required for writes/read-state updates.
- Unsupported attachments and group-conversation creation return explicit non-success responses; they are not mocked.
- Error responses are sanitized and carry request/correlation identifiers when supplied by the canonical middleware.

## Socket.IO events

**Client → server:** `room:join`, `room:leave`, `typing:start`, `typing:stop`.

**Server → client:** `conversation:joined`, `chat:error`, `message:new`, `message:update`, `message:delete`, `conversation:update`, `conversation:read`, `typing:start`, `typing:stop`.

Every join and typing event revalidates current conversation membership and derives the room from the authenticated tenant. Message persistence happens via REST and is broadcast only after the transaction completes. Reconnect logic in the existing frontend hook rejoins and performs REST reconciliation.

## Not yet part of the verified contract

Group creation/moderation, archive/mute, attachments, delivery acknowledgements, notification delivery, support-thread APIs and multi-instance Redis fan-out are not accepted as complete by this change set.
