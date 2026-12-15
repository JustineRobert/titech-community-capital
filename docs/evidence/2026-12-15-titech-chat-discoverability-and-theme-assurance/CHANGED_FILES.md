# Changed-file discovery — TITechChat and official theme remediation

**Comparison source:** user-supplied archive SHA-256 `f47136e94d96607be6bd2cdc9fcbbb25062ead7e6ed1e978ca5f0b0434f27cd6`.  
**Method:** per-file SHA-256 comparison of the original ZIP members against the final extracted worktree. This is an archive delta, not a Git diff.  
**Machine-readable index:** `changed-files.csv` (all paths, change types and before/after hashes).

## 1. Application and configuration changes

### Chat navigation and routing

- `frontend/src/navigation/navigationRegistry.js` — keep TITechChat in the canonical navigation registry; make unset discovery configuration resolve to visible by default while explicit `false` still hides it.
- `frontend/src/routes/AppRoutes.jsx` — retain the protected `/chat` route; change only the frontend discovery default, not its authentication wrapper.
- `frontend/.env.example` and `frontend/.env.production.example` — document the frontend-only discovery flag default.
- `backend/.env.example` and `backend/.env.production.example` — keep actual server activation controlled by `TITECH_CHAT_ENABLED=false` until release evidence passes.

### Chat page, state and component integration

- `frontend/src/pages/TITechChat.jsx` — use the existing `chatSlice.js`, correct active conversation ID selection and canonical component imports.
- `frontend/src/pages/TITechChat.js` — repair the stale/legacy page's import/action consistency; the canonical router remains on `.jsx`.
- `frontend/src/components/chat/Composer.jsx` — resolve the attachment-preview JSX module explicitly.
- `frontend/src/components/chat/composer.css` — map the legacy component-level colour variables onto official semantic palette/state/surface tokens and explicit light/dark theme values.
- `frontend/src/components/chat/ConversationDetail.jsx` — new adapter connecting authenticated context and existing MessagePanel to canonical `fetchMessages`, `markConversationRead` and `sendMessage` actions; attachments stay disabled.
- `frontend/src/components/chat/` — eight new stylesheets for message panel, empty state, message list, conversation list, conversation item, conversation header, message bubble and typing indicator. They use existing TITech semantic theme/state tokens.

### Existing Dashboard and platform styles

- `frontend/src/components/ErrorState.css`
- `frontend/src/components/FAQ.css`
- `frontend/src/components/Forum.css`
- `frontend/src/components/GroupCard.css`
- `frontend/src/components/HelpCenter.css`
- `frontend/src/components/KPIWidget.css`
- `frontend/src/components/LegalDocuments.css`
- `frontend/src/components/MobileMoneyPayment.css`
- `frontend/src/components/chat/composer.css`
- `frontend/src/pages/AdminDashboard.css`
- `frontend/src/pages/AdminRiskDashboard.css`
- `frontend/src/pages/CreateGroup.css`
- `frontend/src/pages/Dashboard.css`
- `frontend/src/pages/ForgotPassword.css`
- `frontend/src/pages/Legal.css`
- `frontend/src/pages/LegalPages.css`
- `frontend/src/pages/Login.css`
- `frontend/src/pages/Logout.css`
- `frontend/src/pages/Register.css`
- `frontend/src/pages/Reports.css`
- `frontend/src/pages/ResetPassword.css`
- `frontend/src/pages/TITechChat.css`
- `frontend/src/pages/TITechChat/ChatHome.css`
- `frontend/src/pages/TITechChat/LoanThreads.css`
- `frontend/src/pages/TITechChat/SavingsThreads.css`
- `frontend/src/pages/Transactions.css`
- `frontend/src/pages/onboarding/KYCVerification.css`
- `frontend/src/styles/adminDashboard.css`

The 31 OS dark-mode media blocks in these 28 stylesheets were made subordinate to the user-selected TITech theme. The official palette itself was not changed.

## 2. Tests and readiness gates

- `scripts/chat-production-gate.mjs` — add explicit checks for canonical Chat module/style integration.
- `scripts/chat-production-gate.test.mjs` — add regression tests for missing conversation detail/message adapter and missing styles.
- `scripts/official-theme-audit.mjs` — fail when operating-system dark preference rules remain in frontend component CSS.
- `scripts/tests/core-dashboard-brand-contract.test.mjs` — verify the explicit theme contract across frontend CSS and ensure Chat composer semantic colours do not maintain a parallel palette.
- `scripts/tests/navigation-routes-contract.test.mjs` — verify the protected Chat page and canonical imports.
- `scripts/tests/platform-home-route-contract.test.mjs` — retain Platform Home service discovery contracts.

## 3. Project truth and generated evidence

Root documentation refreshed with the current result and caveats:

- `README.md`
- `TITECH_PLATFORM_TRUTH.md`
- `TITECH_IMPLEMENTATION_INVENTORY.md`
- `TITech_EXECUTION_REPORT.md`
- `TITech_EXECUTION_CHANGED_FILES.md`

Dated evidence is stored in this folder. `logs/` contains the exact terminal outputs for each check; `reports/` contains JSON snapshots produced by the gates. `changed-files.csv` enumerates every added/modified/deleted archive path and hash. Evidence artifacts prove only the local source checks that actually ran, not remote CI, live infrastructure or deployment.

## 4. Protected architecture / what was not replaced

This remediation did not create another authentication authority, tenant resolver, RBAC registry, database, ledger, reconciliation engine, payment engine or Socket.IO server. Existing JWT/HttpOnly refresh-cookie architecture, tenant context, canonical API routes/models and financial authority remain the source of truth. Group messaging, attachments, live premiums, insurer operations and refugee-partner operational activation remain fail-closed.
