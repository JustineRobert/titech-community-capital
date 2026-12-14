# Folder-by-folder implementation discovery

This describes the exact archive-local delta applied on 15 December 2026. No files were removed.

## 1. `backend/modules/chat/`

- **Added `chatAvailability.js`:** server-side state resolver for disabled, unavailable dependencies, degraded local-only capability and fully available distributed delivery.
- **Added `chatAvailability.test.js`:** native Node unit tests for all availability states.
- **Modified `chat.routes.js`:** exposes `GET /api/v1/chat/status` through the already mounted authenticated and tenant-authorized Chat router. It reads the existing MongoDB, Redis and Socket.IO state; the Redis adapter must be explicitly attached before full distributed availability can be reported.

## 2. `frontend/src/navigation/`

- **Modified `navigationRegistry.js`:** enriches the existing `chat` registry entry with service-directory metadata. Existing feature flag, `/chat` destination and authenticated access remain. The Navbar desktop/mobile navigation and Dashboard menu continue to derive from this one registry.

## 3. `frontend/src/pages/`

- **Modified `Dashboard.jsx`:** adds a Chat availability fetch and uses the existing role/feature-filtered navigation item to decide whether the shortcut appears. It loads unread counts from the authenticated conversation API; it does not invent a count when the request fails.
- **Modified `Dashboard.css`:** adds theme-token-based styles for the Chat service shortcut and its state labels.
- **Modified `TITechChat.jsx`:** the protected workspace waits for server-reported availability before loading conversation data and provides explicit checking, unavailable/retry and degraded states.
- **Modified `TITechChat.css`:** adds semantic-token availability/degraded state presentation.

## 4. `frontend/src/services/`

- **Modified `chatService.js`:** adds `fetchChatAvailability()` through the canonical API client. Existing authentication/session transport and message service calls remain in place.

## 5. `frontend/src/pages/platform/`

- **Modified `PlatformHomePage.jsx`:** registers the existing Lucide `MessageCircle` icon in the existing registry-driven service catalogue. No duplicate catalogue or route was created.

## 6. `scripts/`

- **Modified `chat-production-gate.mjs`:** retains the original nine checks and adds five source-contract checks for discovery, Dashboard shortcut, Platform Home and server/client availability alignment.
- **Modified `chat-production-gate.test.mjs`:** expands fixtures and contracts for those checks. The gate still blocks when Redis adapter or real browser evidence is missing.

## 7. Root package configuration

- **Modified `package.json`:** extends the existing `test:chat:readiness` command to run both the existing production-gate contract tests and the four new availability-policy tests.

## 8. `reports/`

The test and static-audit scripts emitted JSON reports for Chat readiness, official company contacts, theme coverage and RBAC. These files are evidence outputs, not new runtime services or configuration switches.

## 9. `docs/`

- Updated `TITECH_PLATFORM_TRUTH.md`, `TITECH_IMPLEMENTATION_INVENTORY.md` and `README.md` with the latest dated status overlay.
- Added `docs/evidence/2026-12-15-enterprise-e2e-increment/` with baseline, implementation result, test matrix, changed-file map, this folder guide, machine-readable remediation register, release decision and captured logs.

## 10. Preservation and non-changes

- No `.git` metadata was manufactured.
- No Git reset, clean, force-push, commit, remote update or deployment was performed.
- No new auth provider, tenant authority, navigation registry, Socket.IO server, message database, ledger or payment engine was introduced.
- No JWT or refresh token storage behavior was changed.
- No change was made to financial account fail-closed guards or production approval state.
- No group messaging or private attachment switch was enabled.
- No official palette, logo, tagline, legal name or theme contract was replaced.
- No files were deleted and the historical 201-file zero-byte inventory was not altered.
