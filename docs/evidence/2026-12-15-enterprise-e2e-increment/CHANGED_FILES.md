# Changed-file discovery — 15 December 2026

Comparison method: SHA-256 each regular file in the extracted working tree against the same relative path read directly from the supplied ZIP. This is an archive-to-working-tree comparison, not `git diff`; the ZIP contains no `.git` metadata.

## Application and quality-gate files

| Path | Change | Purpose |
|---|---|---|
| `backend/modules/chat/chatAvailability.js` | Added | Pure server-side availability policy: disabled, dependencies unavailable, degraded/local instance, fully distributed. |
| `backend/modules/chat/chatAvailability.test.js` | Added | Four native tests for fail-closed and degraded/available capability states. |
| `backend/modules/chat/chat.routes.js` | Modified | Adds authenticated `GET /api/v1/chat/status`; retains existing parent authentication/tenant middleware and existing route/service contracts. |
| `frontend/src/services/chatService.js` | Modified | Adds availability lookup via the canonical API client. |
| `frontend/src/pages/TITechChat.jsx` | Modified | Checks server status before inbox fetch; shows checking, retry, unavailable and degraded states. |
| `frontend/src/pages/TITechChat.css` | Modified | Adds availability/degraded notices using current semantic theme tokens. |
| `frontend/src/navigation/navigationRegistry.js` | Modified | Adds `platformDiscovery` metadata to the existing Chat registry entry; no second registry. |
| `frontend/src/pages/Dashboard.jsx` | Modified | Adds role/flag-filtered Chat quick-access card, server status check and authenticated unread count retrieval. |
| `frontend/src/pages/Dashboard.css` | Modified | Styles the Chat shortcut using the existing dashboard/semantic token system. |
| `frontend/src/pages/platform/PlatformHomePage.jsx` | Modified | Adds `MessageCircle` to the existing service-directory icon mapping so the canonical registry entry is discoverable. |
| `scripts/chat-production-gate.mjs` | Modified | Preserves original nine gate identities and adds five source-contract checks for navigation, Dashboard, Platform Home and availability. |
| `scripts/chat-production-gate.test.mjs` | Modified | Updates source-gate test fixtures for the new checks. |
| `package.json` | Modified | Includes new native Chat availability tests in `test:chat:readiness`. |

## Generated reports added by the executed checks

| Path | Purpose |
|---|---|
| `reports/i18n-human-review/chat-2026-12-15/chat-production-gate.json` | Generated Chat gate output: 12 PASS / 2 BLOCKED. |
| `reports/official-company-contact-gate.json` | Output of the official company contact gate (9 checks PASS). |
| `reports/official-theme-audit.json` | Output of the theme audit (88 CSS files, 17 dashboard contracts). |
| `reports/rbac-security-gate.json` | Output of the RBAC static/policy gate (PASS). |

## Execution evidence and platform documents

| Path | Change | Purpose |
|---|---|---|
| `docs/evidence/2026-12-15-enterprise-e2e-increment/BASELINE.md` | Added | Source, environment and platform baseline. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/IMPLEMENTATION_REPORT.md` | Added | Engineering result and release decision. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/TEST_RESULTS.md` | Added | Tests run, blocked tests and exact limitations. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/CHANGED_FILES.md` | Added | This file-by-file change map. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/FOLDER_BY_FOLDER_DISCOVERY.md` | Added | Folder-by-folder change explanation and preserved architecture inventory. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/RELEASE_DECISION.md` | Added | Independent Chat and platform release-gate status. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/REMEDIATION_REGISTER.json` | Added | Machine-readable prioritized remediation status and next-action register. |
| `docs/evidence/2026-12-15-enterprise-e2e-increment/logs/*` | Added | Captured logs for test and static-gate commands. |
| `TITECH_PLATFORM_TRUTH.md` | Modified | Adds this execution's findings, changes, evidence and blockers at the top. |
| `TITECH_IMPLEMENTATION_INVENTORY.md` | Modified | Adds current implementation status and unverified lifecycle gaps at the top. |
| `README.md` | Modified | Adds a short latest execution overlay and links to evidence. |

## Totals

- Existing application/config/test files modified: 11.
- Existing platform-truth/root documents modified: 3.
- Total existing files modified: 14.
- New application source/test files: 2.
- Generated audit/report artifacts: 4.
- New dated evidence files: 6 Markdown documents, 1 JSON remediation register and 12 captured logs.
- Root/platform-truth documentation updates: 3.
- Total added files: 25 (2 application source/test files, 4 generated report JSON files, 6 Markdown evidence files, 1 remediation JSON register and 12 log files).
- Files removed: **0**.
- Historical zero-byte baseline: **201 files unchanged**; no newly unreviewed zero-byte files.

All historical source and user-provided files were preserved. No Git reset/clean, migration against production data, credential changes, external account action or deployment was performed.
