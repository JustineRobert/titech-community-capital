# TITech repository change discovery — 10 December 2026

This compares the extracted source tree with a pre-change SHA-256 inventory captured in this session. It is a file-level comparison, not a Git diff: the supplied ZIP contains no `.git` metadata. No source files were removed.

- Baseline files: **4507**
- Final archive files: **4531**
- Total added: **24**
- Modified: **19**
- Removed: **0**
- Manifest-listed additions: **21**
- Zero-byte files: **201 discovered; all 201 baseline zero-byte paths unchanged.**

The change manifests exclude their own CSV/JSON/checksum files to avoid self-referential hashes; totals above include those artifacts.

## Added implementation and report files

- **`backend/migrations/20261210_143000_chat_message_idempotency.js`** — Additive unique-index migration with duplicate historical-key preflight; not executed.
- **`backend/modules/chat/chat.routes.js`** — New fail-closed authenticated /api/v1/chat routes; direct text chat only.
- **`backend/modules/chat/chat.service.js`** — New ESM domain service reusing canonical models, tenant scoping, transaction/idempotency/audit.
- **`docs/communication/TITECHCHAT_API_SOCKET_CONTRACT.md`** — Documents implemented REST/socket surface and unavailable capabilities.
- **`docs/communication/TITECHCHAT_ARCHITECTURE.md`** — Documents canonical Chat architecture and boundaries.
- **`docs/communication/TITECHCHAT_DEPLOYMENT_RUNBOOK.md`** — Fail-closed deployment, migration, verification and rollback guidance.
- **`docs/communication/TITECHCHAT_IMPLEMENTATION_SPEC.md`** — Source-scope implementation status.
- **`docs/communication/TITECHCHAT_RELEASE_READINESS.md`** — Chat gate statuses and outstanding release blockers.
- **`docs/communication/TITECHCHAT_SECURITY_THREAT_MODEL.md`** — Chat threat model and remaining verification.
- **`docs/evidence/remediation/2026-12-10/CHANGED_FILES_AND_DISCOVERY.md`** — Step-by-step source and evidence change discovery report.
- **`docs/evidence/remediation/2026-12-10/EXECUTION_REPORT.md`** — Full final execution report.
- **`docs/evidence/remediation/2026-12-10/RELEASE_DECISION.txt`** — Machine-readable release decision label and summary.
- **`docs/evidence/remediation/2026-12-10/execution-commands.log`** — Exact command list and execution exit summaries.
- **`docs/evidence/remediation/2026-12-10/external-dependencies.json`** — External access and provider dependency register.
- **`docs/evidence/remediation/2026-12-10/platform-truth.json`** — Machine-readable baseline, platform and release truth.
- **`docs/evidence/remediation/2026-12-10/release-gates.json`** — Machine-readable release gate status.
- **`docs/evidence/remediation/2026-12-10/test-results.json`** — Machine-readable executed test and blocker results.
- **`docs/ussd-offline/EXECUTION_STATUS_2026-12-10.md`** — USSD contract-only and offline encryption gap report.
- **`reports/i18n-human-review/2026-12-10-chat-remediation-final/chat-production-gate.json`** — Execution evidence artifact.
- **`reports/i18n-human-review/2026-12-10-chat-remediation/chat-production-gate.json`** — Fresh Chat production gate output; 6 PASS / 2 BLOCKED.

## Modified source and gate files

- **`backend/middleware/auth.js`** — Adds Socket.IO token authentication using persisted canonical identity/session-version checks.
- **`backend/models/Message.js`** — Adds optional immutable idempotency key and partial unique index.
- **`backend/routes/index.js`** — Mounts Chat under canonical API with existing auth and tenant middleware.
- **`backend/services/socket.js`** — Uses single canonical Socket.IO instance; authenticated handshake and gated Chat handlers.
- **`backend/sockets/chatSocket.js`** — Adds ESM tenant-qualified, membership-checked socket rooms and typing.
- **`frontend/src/__tests__/chat/chatApi.test.js`** — Aligns Chat API tests with shared authenticated client and endpoints.
- **`frontend/src/components/Navbar.jsx`** — Adds Chat icon mapping.
- **`frontend/src/navigation/navigationRegistry.js`** — Adds feature-flagged role-aware Chat navigation entry.
- **`frontend/src/routes/AppRoutes.jsx`** — Adds protected /chat route; public FAQ remains separate.
- **`frontend/src/services/chatApi.js`** — Uses shared authenticated API client and versioned route; idempotency.
- **`frontend/src/services/chatService.js`** — Aligns Chat service transport with platform API client.
- **`frontend/src/sockets/chatSocket.js`** — Fixes token getter import to use shared in-memory API token accessor.
- **`frontend/src/store/chat/chatOperations.js`** — Creates client-side message idempotency identifiers.
- **`reports/i18n-human-review/2026-11-21-1146Z/chat-production-gate.json`** — Reconstructed historical baseline report; explicitly not a fresh test run.
- **`reports/official-company-contact-gate.json`** — Refreshed source gate evidence for organization contacts.
- **`reports/official-theme-audit.json`** — Refreshed source gate evidence for official theme palette and dashboard contracts.
- **`reports/rbac-security-gate.json`** — Refreshed RBAC source gate evidence.
- **`scripts/chat-production-gate.mjs`** — Corrects protected route discovery and dual tenant-identifier source checks.
- **`scripts/chat-production-gate.test.mjs`** — Updates source-gate fixtures and regression assertions.

## Step-by-step discovery

1. **Repository provenance:** ZIP is not a Git checkout. Remote `main`, commit ancestry, implementation branch and protected-branch state were not verified.
2. **Official brand:** theme, organization and contacts gates pass. Nine palette colours, centralized light/dark tokens, 87 CSS files and 17 dashboard theme contracts are covered.
3. **Chat baseline:** located existing UI, canonical Conversation/Message/MessageAudit models, route registry and single Socket.IO bootstrap. The active member Chat path was not fully connected.
4. **Chat source remediation:** added ESM service/routes, mounted via existing authentication and tenant middleware, added protected `/chat`, aligned clients to shared API and idempotency.
5. **Tenant boundary:** separated Mongo `Tenant._id` ownership for User/Conversation from `Tenant.tenantId` string partition key for Message/MessageAudit. Both derive from trusted server-side middleware.
6. **Fail-closed functionality:** Chat is disabled by default and still blocked on Redis multi-instance fan-out and authenticated browser E2E. Group creation/attachments and unsupported functions are explicitly unavailable.
7. **USSD/offline:** the USSD contract gate passes as contract-only; live providers remain unverified/disabled. Active offline queue payloads are not encrypted at rest.
8. **Verification:** 15 changed JS/MJS syntax checks pass; 2/2 Chat gate tests pass; theme, organization, contacts, static finance, RBAC source, USSD contract and zero-byte gates pass. Builds and runtime integration are blocked/not run.
9. **Release:** `NOT_READY_FOR_PRODUCTION`; `productionApproved=false`.

## Full file-by-file records

See `changed-files.csv`, `changed-files.json` and `changed-file-checksums.json`.
