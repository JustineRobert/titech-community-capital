# TITechChat release readiness — 10 December 2026

**Decision: BLOCKED — not approved for production.** `productionApproved=false`.

| Gate | Current status | Evidence / next action |
|---|---|---|
| G01 Canonical API mounted | PASS (source gate) | `/api/v1/chat` mounted in canonical route registry |
| G02 Protected workspace | PASS (source gate) | `/chat` nested under existing ProtectedRoute/ProtectedLayout; frontend flag defaults off |
| G03 ESM implementation | PASS (source gate) | Canonical ESM Chat service and router created; legacy CJS paths remain unmounted |
| G04 Socket authentication | PARTIAL | Handshake uses canonical persisted identity/token-version helper; needs runtime session test |
| G05 Room authorization | PASS (source gate) | Membership and tenant checked before room join/typing |
| G06 Tenant-scoped persistence | PASS (source gate) | Message read/write queries include tenant, conversation and authenticated participant scope |
| G07 Redis distribution | BLOCKED | `@socket.io/redis-adapter` dependency/configuration absent; two-instance test not run |
| G08 Direct/group messaging | PARTIAL | Direct text conversations enabled behind flag; group creation disabled pending canonical policy integration |
| G09 Read/unread | PARTIAL | Basic read-by and unread counter logic implemented; no live verification |
| G10 Security/cross-tenant | NOT_RUN | Need two-tenant runtime/API/WebSocket tests |
| G11 Database integration | BLOCKED | No database connection or replica-set environment supplied |
| G12 Multi-user browser E2E | BLOCKED | No test accounts, installed browser dependencies or executed evidence |
| G13 Responsive/accessibility | NOT_RUN | Requires frontend install and browser/device verification |
| G14 Deployment readiness | BLOCKED | No Render/Vercel dashboard access or runtime v24/npm11 in this environment |
| G15 Documentation/evidence | PARTIAL | Specs, architecture, API/socket contract, threat model and runbooks added; operational proof outstanding |

## Remaining limitations

- Redis adapter/distributed event propagation.
- Multi-user Playwright journey and security abuse suite.
- Real MongoDB replica-set transactions and idempotency index migration.
- Group creation/moderation and historical-membership policy.
- Private attachments, malware scanning and download authorization.
- Delivery/read receipts at scale, presence, notifications and archive/mute.
- Session revocation propagation to already connected sockets.
- Performance, retention and institutional moderation/legal review.

Do not enable production Chat merely because the source-level checks pass. Complete all remaining gates and obtain explicit release approval.
