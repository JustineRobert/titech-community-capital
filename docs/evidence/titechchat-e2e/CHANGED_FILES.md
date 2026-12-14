# TITechChat changed-file discovery — 14 December 2026

The file list below was produced by comparing the updated extraction with a second untouched extraction of the supplied ZIP. The archive contains no `.git` metadata, so this is an archive-to-workspace comparison, not a Git diff. **38 paths changed: 14 added, 24 modified, 0 deleted.** No original files were deleted in this increment.

## Step-by-step change map

### 1. Backend permission authority and API

| File | Change |
|---|---|
| `backend/middleware/platformPermissions.js` | Added the canonical Chat action names `chat:discover`, `chat:read`, `chat:send` and a limited participant-role capability allowlist. Explicitly assigned permissions and platform-admin wildcard behavior remain intact. |
| `backend/modules/chat/chat.routes.js` | Added authenticated `/status` capability discovery, kept the server-side fail-closed flag, required `chat:read` on operational routes and `chat:send` on create/send/edit/delete actions. |
| `backend/sockets/chatSocket.js` | Reused canonical `hasPermission` for room joins and typing events before the existing tenant/conversation membership authorization. No second socket server was added. |

### 2. Frontend navigation, dashboard and workspace

| File | Change |
|---|---|
| `frontend/src/navigation/navigationRegistry.js` | Removed the frontend-only Chat feature flag and added role-filtered, server-gated platform discovery metadata to the existing `chat` item. |
| `frontend/src/routes/AppRoutes.jsx` | Kept `/chat` under the existing protected route/layout and removed the Vite-flag redirect to Dashboard. Server capability state controls the page behavior. |
| `frontend/src/pages/Dashboard.jsx` | Added a TITechChat dashboard service card derived from the canonical registry; displays a server-gated status and status-view action, not a fabricated unread count. |
| `frontend/src/pages/Dashboard.css` | Styled the new status/card surfaces with existing semantic theme tokens. |
| `frontend/src/pages/platform/PlatformHomePage.jsx` | Added the Chat icon and localized server-gated status/action in the existing service directory. |
| `frontend/src/layouts/AdminLayout.jsx` | Added the MessageCircle icon mapping support to the existing role-aware layout. |
| `frontend/src/pages/TITechChat.js` | Added server capability fetch, explicit disabled/permission-denied state and locale/direction support. |
| `frontend/src/pages/TITechChat.css` | Styled the availability state using existing Chat semantic theme tokens. |
| `frontend/src/services/chatApi.js` | Added the shared API-client `getStatus()` call. |
| `frontend/src/store/chatSlice.js` | Preserved stable server error codes in rejected conversation-load payloads so the page can distinguish disabled and denied states. |

### 3. Localization

| File | Change |
|---|---|
| `frontend/src/i18n/locales/en/common.json` | Added 13 Chat dashboard/status strings. |
| `frontend/src/i18n/locales/sw/common.json` | Added matching Kiswahili keys. |
| `frontend/src/i18n/locales/fr/common.json` | Added matching French keys. |
| `frontend/src/i18n/locales/ar/common.json` | Added matching Arabic keys; the workspace applies the shared RTL direction. |

Locale key presence and resource parity are tested; human translation approval is not claimed.

### 4. Quality gates and tests

| File | Change |
|---|---|
| `package.json` | Expanded `test:chat:readiness` to run Chat release-gate tests, Chat permission tests, Chat locale contract tests and navigation registry tests. |
| `scripts/chat-production-gate.mjs` | Strengthened source checks for `chat:discover/read/send`, role-aware canonical navigation, dashboard shortcut, Platform Home server-gated status and workspace status handling. |
| `scripts/chat-production-gate.test.mjs` | Updated the complete-source fixture to exercise the expanded integration contract without claiming real browser evidence. |
| `scripts/tests/chat-permissions.test.mjs` | Added native tests for allowed participant roles, unrelated-role denial, explicit permission assignment and middleware behavior. |
| `scripts/tests/chat-i18n-contract.test.mjs` | Added English/Swahili/French/Arabic string parity tests. |
| `scripts/tests/navigation-registry-contract.test.mjs` | Added role-aware Chat discovery and server-gate assertions. |
| `scripts/tests/platform-home-route-contract.test.mjs` | Added assertions for server-gated label, status action and icon. |

### 5. Documentation/evidence

| File | Change |
|---|---|
| `docs/communication/TITECHCHAT_IMPLEMENTATION.md` | New consolidated implementation and scope record. |
| `docs/communication/TITECHCHAT_SECURITY.md` | New Chat security/control boundary record. |
| `docs/communication/TITECHCHAT_API.md` | New source-route reference and failure semantics. |
| `docs/communication/TITECHCHAT_OPERATIONS.md` | New fail-closed operations and release checklist. |
| `docs/evidence/titechchat-e2e/BASELINE.md` | Records source archive provenance and environment limits. |
| `docs/evidence/titechchat-e2e/BASELINE.json` | Machine-readable baseline. |
| `docs/evidence/titechchat-e2e/EXECUTION_REPORT.md` | Records implementation and honest release decision. |
| `docs/evidence/titechchat-e2e/TEST_RESULTS.md` | Records exact test commands and outcomes. |
| `docs/evidence/titechchat-e2e/CHANGED_FILES.md` | This change map. |
| `docs/evidence/titechchat-e2e/RELEASE_DECISION.md` | Separate Chat and platform release gates. |
| `TITECH_PLATFORM_TRUTH.md` | Added the 14 December Chat discovery/authorization increment above historical entries. |
| `TITECH_IMPLEMENTATION_INVENTORY.md` | Added the current archive-local Chat implementation overlay above historical entries. |

## Preserved

- Existing authentication, refresh-token/session lifecycle and shared API client.
- Existing tenant context and RBAC authority.
- Existing React Router and navigation registry.
- Existing MongoDB Conversation/Message/MessageAudit models and service ownership.
- Existing single Socket.IO server and its authenticated connection path.
- Existing Redis prefix/namespace and configuration; no adapter is claimed.
- Existing financial transaction/ledger/reconciliation architecture; no Chat financial side effects were added.
- Existing circular logo, nine-colour palette, 17 dashboard theme contracts and light/dark token runtime.
- Existing zero-byte regression controls and untouched historical empty files.

## Deleted files

None.
