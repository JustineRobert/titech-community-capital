# TITechChat — Security and privacy controls

**Assessment date:** 14 December 2026  
**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.

## Security boundary

The frontend is a discovery/presentation surface only. Authentication, session validation, tenant resolution, action authorization, conversation membership and message access are server-side requirements.

## HTTP access controls

- The canonical `/api/v1/chat` route is mounted behind the existing authentication and tenant-authorization middleware.
- `GET /status` requires `chat:discover`.
- Operational conversation routes require `chat:read`.
- Conversation creation and message mutations require `chat:send`.
- The operational feature flag fails closed when `TITECH_CHAT_ENABLED` is not exactly `true`.
- The authenticated tenant context is passed into the service; the client does not establish tenant identity by submitting an arbitrary tenant identifier.

## Action permission baseline

`backend/middleware/platformPermissions.js` is the permission authority reused by Chat. The baseline permits `chat:discover`, `chat:read` and `chat:send` to `TENANT_ADMIN`, `GROUP_ADMIN`, `GROUP_LEADER`, `GROUP_MEMBER`, `MEMBER` and `PARTICIPANT`. `PLATFORM_ADMIN` continues to inherit its existing wildcard permission. Explicitly assigned canonical permissions are honored. Unrelated roles do not gain Chat access by default.

This action grant does not imply access to all conversations. The domain service must also prove active membership in the tenant-scoped conversation. Any change to this role allowlist requires security review and corresponding tests.

## Socket controls

The canonical Socket.IO service authenticates using the existing authenticated socket-token flow; the Chat implementation does not put credentials in a URL query string. Chat handlers are attached to the existing Socket.IO instance, not a second server. Room joins verify `chat:read`, user/tenant context and active conversation membership. Typing events additionally require `chat:send`. The client cannot authorize itself by supplying a room name.

Redis Socket.IO adapter distribution is not configured in the supplied source snapshot. Multi-instance fan-out must remain a release blocker until the adapter is implemented and exercised against the deployed Redis topology.

## Data isolation and financial boundary

The existing Conversation, Message and MessageAudit records are reused. The Chat service resolves a tenant ObjectId for conversation ownership and the canonical tenant key for message/audit partitioning. The current source-level gate detects these dual tenant fields. Real two-tenant database adversarial tests remain outstanding.

Chat writes are separate from financial operations. A message, socket event or delivery indicator must never create or mutate a FinancialTransaction, account balance, settlement or ledger journal.

## Privacy rules

- Do not log message bodies, authentication credentials or private attachment contents.
- Keep private conversation resources tenant- and membership-scoped.
- Do not equate an emitted socket event with server persistence, recipient delivery or read confirmation.
- Do not enable attachments until private storage, malware scanning, scoped download authorization and retention/deletion governance are implemented and tested.
- Establish an approved retention schedule and authorized investigation/export controls before production activation.

## Outstanding security evidence

The local run did not execute MongoDB adversarial tests, session-expiry browser tests, two-tenant socket-room attacks, Redis failure recovery, DAST/penetration testing or independent security review. A source test is not security certification. The Chat production gate stays blocked pending Redis distribution and real multi-user browser proof.
