# TITechChat — Implementation and integration status

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Assessment date:** 14 December 2026

## Purpose

TITechChat is the tenant-scoped communication service inside the existing TITech application. This implementation reuses the established React Router, navigation registry, authenticated API router, platform permission boundary, MongoDB/Mongoose models and single Socket.IO server. It does not create a second application, identity authority, tenant authority, socket server, notification service or financial ledger.

## Current integrated surfaces

| Surface | Current implementation | Evidence level |
|---|---|---|
| API | `/api/v1/chat` is mounted in the canonical backend route registry behind `authenticate` and `tenantAuthorization`. | Source implemented; contract gate passed |
| Status discovery | `GET /api/v1/chat/status` checks `chat:discover` and returns a safe enabled/disabled state. | Source implemented; unit/contract tested |
| Operational HTTP | The router fails closed unless `TITECH_CHAT_ENABLED=true`; operational routes require `chat:read`; message/conversation mutations require `chat:send`. | Source implemented; unit/contract tested |
| Workspace | `/chat` is registered under the existing protected React route/layout. | Source implemented; route contract passed |
| Dashboard | The authenticated dashboard derives its TITechChat shortcut from the shared registry and labels the server-gated state. | Source implemented; source-contract tested |
| Platform Home | The service directory derives the Chat card from the same canonical navigation entry and shows a server-gated label/status link. | Source implemented; route-contract tested |
| Desktop/mobile navigation | The existing Navbar/AdminLayout navigation consumes the canonical registry; the Chat registry entry is role-filtered and no longer depends on a Vite build-time enable flag. | Source implemented; registry/placement tests passed; not browser-certified |
| Workspace status | The page calls the backend status endpoint and presents disabled/permission-denied states rather than a blank inbox or fake message state. | Source implemented; locale contract tested |
| Socket.IO | Chat handlers attach to the existing Socket.IO server only when the server-side flag is enabled. | Source implemented; static gate passed |
| Room access | Room joining verifies `chat:read`, authenticated tenant context and active conversation membership. Typing events additionally require `chat:send`. | Source implemented; static and permission tests passed |
| Persistence | Existing Conversation, Message and MessageAudit models/services are retained; tenant ownership is checked in the service layer. | Existing source and static tenant-persistence check passed; live DB proof not run |

## Role policy

The current action permissions are `chat:discover`, `chat:read` and `chat:send`. Platform administrator access continues through the canonical platform-admin wildcard. The current participant allowlist is tenant administrator, group administrator, group leader, group member, member and participant. An explicitly assigned canonical permission is also honored. The backend remains authoritative; menu visibility is not a security boundary. Conversation membership and tenant-scoped resource access are separately enforced by the Chat service.

The role allowlist is a current baseline policy, not a substitute for institution-specific permission review. `chat:manage`, moderation, member administration, attachments and group-chat governance are not declared implemented by this increment.

## Disabled-by-default operation

The server-side `TITECH_CHAT_ENABLED` gate remains closed unless an authorized release process enables it. `GET /status` remains available to users with discovery permission so the UI can explain the state. Conversation reads, message sends, edits and deletes remain unavailable while the operational gate is closed. The frontend no longer decides service activation through `VITE_TITECH_CHAT_ENABLED`.

## Deliberate scope boundaries

- The current REST conversation creation scope is direct messaging; group conversation creation is not declared complete.
- Attachments remain disabled pending private storage, scanning, download authorization and retention controls.
- No aggregate dashboard/menu unread badge was added; conversation-level unread counts are present in the existing Chat service, but notification/badge synchronization is not independently proven here.
- Presence, delivery receipts and read receipts are not represented as verified simply because Socket.IO exists.
- No message content is routed through the TITech financial ledger.

## Release gate

`npm run chat:production-gate` currently returns **BLOCKED (6/8 checks pass)**. The two mandatory blockers are a configured Socket.IO Redis adapter and executed authenticated multi-user browser E2E evidence. Do not enable production Chat until those, the remaining security/operational reviews and the wider platform release requirements are verified.
