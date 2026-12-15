# TITech Community Capital — Chat, theme and inclusive-platform assurance report

**Execution date:** 15 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Source repository:** https://github.com/JustineRobert/titech-community-capital  
**Input artifact:** `titech-community-capital-main.zip`  
**Input SHA-256:** `f47136e94d96607be6bd2cdc9fcbbb25062ead7e6ed1e978ca5f0b0434f27cd6`

## 1. Executive result

The final archive-to-worktree delta contains **45 added files, 48 modified files and 0 deleted files** (93 paths total, including this dated evidence bundle and generated gate reports). The source/config/test changes account for the application remediation; the remainder are reports, reproducible logs and project-truth updates. See `changed-files.csv` for every path and its before/after hashes.

An archive-local remediation was applied to the supplied TITech source tree. The work focuses on (a) TITechChat discoverability and active React/Redux/message component wiring, (b) missing Chat stylesheets that would otherwise make the active component tree fail module resolution, (c) aligning legacy dark-mode CSS with TITech's user-selected theme rather than the operating-system preference, and (d) hardening source gates against regressions.

The updated source archive is useful for code review and continued engineering. It is **not** a production release. `productionApproved` remains `false`; overall release status is **PARTIALLY COMPLETED — BLOCKED**.

## 2. Source provenance and execution environment

The ZIP contains no `.git` directory. The attempted remote `git ls-remote` request could not resolve `github.com`, so the current remote `main` SHA could not be verified. There is no verified Git branch, HEAD SHA, working-tree status, commit, push, merge or deployment associated with this work. The downloadable package is an archive-to-worktree source update, not a Git commit.

Local environment:

| Item | Observed | Repository target | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | Below target |
| npm | `10.9.2` | `>=11` | Below target |
| Root `node_modules` | Absent | Dependencies installed | Not available |
| Frontend `node_modules` | Absent | Dependencies installed | Not available |
| Backend `node_modules` | Absent | Dependencies installed | Not available |
| MongoDB transaction runtime | Not supplied | Required for relevant integration tests | Not run |
| Redis/Socket.IO adapter runtime | Not supplied | Required for distributed Chat | Not run |
| Authenticated browser test accounts | Not supplied | Required for two-user E2E | Not run |

A full Vite production build, backend dependency-backed build, or full package test command is therefore not represented as passed. The repository's syntax/static gates were run where supported.

## 3. TITechChat: implementation and discovery

### 3.1 What was corrected

- The canonical navigation entry remains the sole source of truth. TITechChat discovery now defaults on when `VITE_TITECH_CHAT_ENABLED` is unset and is hidden only when that frontend discovery flag is explicitly `false`.
- `/chat` remains inside the existing authenticated `ProtectedRoute` and `ProtectedLayout`. No public or parallel Chat route was created.
- `VITE_TITECH_CHAT_ENABLED` controls frontend discoverability only. Backend operational activation is still governed by `TITECH_CHAT_ENABLED`, which remains `false` in both backend environment examples.
- `TITechChat.jsx` now imports the actual registered `chatSlice.js` reducer module, uses the correct `setActiveConversationId` action, and normalizes the conversation selection passed by the existing list component.
- The missing `ConversationDetail.jsx` adapter now binds the existing `MessagePanel` to the canonical message fetch, send and read-state actions. It uses the authenticated user/tenant context and does not use the legacy `/api/conversations` route.
- Private message attachments remain disabled in the active composer.
- Eight missing Chat component stylesheets were added, and a relative stylesheet-existence check was added to the Chat readiness gate.
- The existing single Socket.IO bootstrap and current backend message models/services were preserved. No second Socket.IO server, messaging store, or authorization authority was introduced.

### 3.2 Verified local evidence

| Check | Result |
|---|---:|
| Chat production gate | **17 PASS / 2 BLOCKED** |
| Focused Chat/navigation/Dashboard/theme contracts | **33/33 PASS** |
| Reachable relative Chat imports | **23 modules; 0 missing imports** |
| Chat component stylesheet imports | All inspected targets exist |
| Current attachments behavior | Disabled |
| Backend Chat service gate | Remains disabled |

The two Chat release blockers are:

1. **Redis Socket.IO adapter / multi-instance distribution** — the canonical Socket.IO server is not proven to use the required Redis adapter across instances.
2. **Authenticated two-user browser E2E** — no executed Playwright evidence proves message persistence, real-time recipient delivery, read/unread consistency, reload/reconnect recovery and tenant isolation end to end.

The Chat gate intentionally exits non-zero while these two release blockers remain. This is the truthful fail-closed outcome, not a failed test run to be bypassed.

### 3.3 Product boundaries preserved

- **TITechChat**: authenticated, tenant-aware internal messaging.
- **Chat with TITech**: public guided FAQ/institutional enquiries.
- **Support/Helpdesk**: governed operational support.

These are not interchangeable. Group messaging and private attachments remain disabled until their independent authorization, audit, moderation, storage and privacy gates pass.

## 4. Official brand and dashboard themes

The existing nine-colour official palette, circular brand mark, shared semantic tokens, theme runtime and dashboard theme contracts were retained. No separate Chat palette was introduced.

The official palette values remain:

- Deep blue `#0030A0`
- Electric blue `#0058D8`
- Bright blue `#0066E8`
- Cyan `#00B8F8`
- Africa green `#008000`
- Lime green `#A8F000`
- Gold yellow `#F8D800`
- Navy ink `#082B67`
- White `#FFFFFF`

The root theme runtime already uses an explicit user-selected light/dark mode. The review found 31 component-level `prefers-color-scheme: dark` blocks across 28 stylesheet files, which could override the user's saved TITech theme. Those blocks were converted to TITech's explicit root selector contract. Eight new Chat stylesheets use the existing semantic surfaces, borders, text, state and focus tokens. The existing Chat composer’s custom primary/status/surface roles were also mapped to the official theme aliases, including explicit dark-mode text and surface roles.

| Theme check | Result |
|---|---:|
| Official theme audit | **25/25 PASS** |
| Non-brand frontend CSS scanned by palette audit | **96 files** |
| Hard-coded official palette hex values in non-brand CSS | **0** |
| Dashboard theme contracts | **17/17 present** |
| CSS files parsed with PostCSS | **99 parsed; 0 syntax errors** |
| CSS files with explicit dark selector after remediation | **35** |
| OS dark preference overrides remaining | **0** |

This establishes theme-token and explicit-mode consistency. It does not assert that every business workflow has been independently usability-tested in a real browser at each viewport and in both themes.

## 5. Inclusive onboarding and insurer workflow foundations

The source archive already contains refugee/host-community onboarding and insurer-oriented workflow foundations. The focused inclusive-onboarding unit and contract suite passes **33/33**. Those tests cover source-level workflow/policy contracts, including institution/partner context and gated insurance operations.

The platform must use legitimate and verified institutional partners for refugee and host-community participants. Insurer capabilities must remain with properly authorised insurers and partners. The source foundations do **not** prove:

- a signed partner agreement or an operational field partner;
- insurer appointment, licence, delegated authority or underwriting mandate;
- policy issuance, binding coverage or claims approval;
- live premium collection, settlement or payment-provider activation;
- regulatory approval of TITech as an insurer, broker, deposit-taker or other regulated institution.

Backend example flags for refugee onboarding, partner onboarding, insurance onboarding, insurance operations and live-premium processing remain `false`. These controls must not be enabled solely because source files or unit tests exist.

## 6. Security and financial integrity preservation

The following existing architecture was retained and not replaced by this increment: canonical authentication and session lifecycle, JWT/HttpOnly refresh-cookie handling, tenant resolution, RBAC authority, Redis namespace/client, MongoDB `community_savings`, audit architecture, payment/provider abstractions, financial transactions, ledger and reconciliation services. The official operating principle remains **FINANCIAL CORRECTNESS BEFORE CONVENIENCE**.

Static checks passed for RBAC and the 12 canonical financial-control source files. These checks do not substitute for adversarial tests against a live multi-tenant database, provider sandbox, ledger journal or settlement/reconciliation environment.

## 7. Verification evidence

| Gate / suite | Result | Log |
|---|---|---|
| Official theme audit | 25/25 PASS | `logs/official-theme-audit.log` |
| Organization profile | PASS (14 source checks) | `logs/organization-profile-gate.log` |
| Official company contacts | PASS (9 checks) | `logs/official-company-contact-gate.log` |
| RBAC security static gate | PASS | `logs/rbac-security-gate.log` |
| Financial static gate | PASS (12 canonical files) | `logs/financial-static-gate.log` |
| TITech implementation gate | PASS | `logs/titech-implementation-gate.log` |
| Hosting static gate | PASS | `logs/titech-hosting-gate.log` |
| Enterprise syntax gate | PASS (2,706 JS/TS-family files parsed) | `logs/enterprise-syntax-gate.log` |
| Focused Chat/navigation/Dashboard/theme tests | 33/33 PASS | `logs/focused-platform-contracts.log` |
| Inclusive-onboarding unit/contracts | 33/33 PASS | `logs/inclusive-onboarding-unit-contracts.log` |
| CSS syntax | 99 parsed, no errors | `logs/frontend-css-parse.log` |
| Chat reachable local import graph | 23 modules, no missing imports | `logs/chat-import-graph.log` |
| Zero-byte regression gate | PASS; 201 baseline entries retained | `logs/zero-byte-regression-gate.log` |
| Release-readiness source audit | PASS with warnings | `logs/release-readiness-audit.log` |
| Chat release readiness | 17 PASS / 2 BLOCKED | `logs/chat-production-gate.log` |

The release-readiness audit warns that this local executor runs Node 22.16.0 rather than the repository's Node 24.15.0 target and reports 208 repository-wide unresolved/missing local import references outside the focused active Chat import graph. Those warnings are not suppressed or represented as resolved.

## 8. Broader platform work still open

This increment does not complete the entire TITech Community Capital platform. The following enterprise journeys remain incomplete or unverified and must stay on the release backlog:

- institutional due diligence, independent approval and idempotent tenant provisioning;
- complete member KYC, purpose-specific consent, governance and officer approval journeys;
- independently complete SACCO, VSLA, Chama, ROSCA and cooperative financial lifecycles;
- authoritative institution → tenant → group → financial-account mapping;
- verified contribution → provider outcome → settlement → `FinancialTransaction` → balanced ledger → reconciliation → reporting journey;
- persisted pilot lifecycle, monitoring, evaluation and closure;
- real Redis-backed Chat distribution and two-user/tenant browser E2E;
- full dependency-backed build, test, deployment, backup/restore and operational recovery evidence;
- independent security, privacy, legal, partner and regulatory assurance.

No production deployment, GitHub push or current remote commit SHA is claimed.

## 9. Release decision

**PARTIALLY COMPLETED — BLOCKED.**

- `productionApproved=false` is preserved.
- Backend Chat activation remains off.
- Group messaging and private attachments remain off.
- Refugee/insurer live operational flags remain off.
- Live financial and insurer capabilities are not activated.
- No regulatory approval or production readiness is inferred from this source remediation.

## 10. Reproduction commands

Run under the repository-pinned Node/npm versions and with its required dependencies/infrastructure available:

```bash
node scripts/official-theme-audit.mjs
node scripts/chat-production-gate.mjs
node --test scripts/chat-production-gate.test.mjs backend/modules/chat/chatAvailability.test.js scripts/tests/navigation-routes-contract.test.mjs scripts/tests/platform-home-route-contract.test.mjs scripts/tests/navigation-menu-placement.test.mjs scripts/tests/core-dashboard-brand-contract.test.mjs
node --test backend/tests/unit/inclusive-onboarding/*.test.mjs
node scripts/enterprise-gate.mjs --syntax
node scripts/zero-byte-regression-gate.mjs
```

The Chat production gate is expected to remain blocked until Redis adapter/distribution and real two-user browser E2E evidence are supplied.
