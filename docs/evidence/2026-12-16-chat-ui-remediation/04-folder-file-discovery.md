# 04 — Step-by-step folder/file discovery and exact changes

## Discovery sequence

1. Open the repo root and read `TITECH_PLATFORM_TRUTH.md`, `package.json`, root runtime pins and the existing `docs/evidence/2026-12-16-enterprise-fintech-remediation/` record.
2. Follow `frontend/src/routes/AppRoutes.jsx` to the lazy import of `frontend/src/pages/TITechChat.jsx`; do not infer the active page from the similarly named legacy `.js` file.
3. Inspect `frontend/src/pages/TITechChat.jsx` and collect its `titech-chat__...` class identifiers.
4. Compare those names with `frontend/src/pages/TITechChat.css`; the existing CSS predominantly used older selectors and its `.titech-chat-page` token scope was not present in the active JSX page.
5. Inspect `scripts/chat-production-gate.mjs` and `scripts/chat-production-gate.test.mjs`; the readiness gate's dashboard check requires the canonical dashboard availability client and the existing fixture did not model it.
6. Run the focused tests and official theme/organization/deployment gates, then run the actual build and runtime preflight to capture environment blockers.

## Existing files modified

| Path | Change |
|---|---|
| `frontend/src/pages/TITechChat.jsx` | Adds `.titech-chat-page` token scope to all three live render roots; existing page logic, route and security behavior retained. |
| `frontend/src/pages/TITechChat.css` | Corrects shell/workspace layout ownership and styles the active BEM structure with the official semantic tokens; adds mobile, dark-theme, focus, reduced-motion and forced-colour behavior. |
| `scripts/chat-production-gate.test.mjs` | Updates the test fixture to include the actual `fetchChatAvailability()` Dashboard call and the canonical `chatService` status lookup. |
| `package.json` | Adds the active page theme contract test to `test:chat:readiness`; no application dependency added. |
| `TITECH_PLATFORM_TRUTH.md` | Prepends this dated increment, source-provenance caveat and evidence-based release state. |

## New files added

| Path | Purpose |
|---|---|
| `scripts/tests/chat-active-page-theme-contract.test.mjs` | Three dependency-free regression tests covering theme scope, class selector coverage, dark mode, responsive layout, focus and reduced motion. |
| `docs/evidence/2026-12-16-chat-ui-remediation/README.md` | Increment summary and release state. |
| `docs/evidence/2026-12-16-chat-ui-remediation/01-source-baseline-and-scope.md` | Archive provenance and scope limits. |
| `docs/evidence/2026-12-16-chat-ui-remediation/02-chat-interface-remediation.md` | Before/after explanation. |
| `docs/evidence/2026-12-16-chat-ui-remediation/03-verification-results.md` | Executed tests, build blockers and non-executed proofs. |
| `docs/evidence/2026-12-16-chat-ui-remediation/04-folder-file-discovery.md` | This change inventory and discovery order. |
| `docs/evidence/2026-12-16-chat-ui-remediation/raw/*` | Final captured command output: focused TAP tests, full CI attempt, gate JSON, runtime preflight, builds and exit codes. |
| `reports/i18n-human-review/2026-12-16-chat/chat-production-gate.json` | Generated source-gate report from the final Chat gate run. |
| `reports/official-company-contact-gate.json` | Generated official company-contact audit report. |
| `reports/official-theme-audit.json` | Generated official palette/dashboard-theme audit report. |

## Unchanged canonical authorities

Archive comparison (`diff` by path and file bytes) against the original uploaded ZIP found **5 modified existing files, 20 added files and 0 deleted files**. No changes were made to the official logo, `branding/TITECH_OFFICIAL_THEME.json`, brand manifest, backend authentication, JWT/refresh-token authority, tenant/RBAC middleware, Redis client, financial ledger, payment-provider adapters, audit model or reconciliation authority. No legacy SACCO router or unverified payment route was mounted. No production feature flag was enabled.
