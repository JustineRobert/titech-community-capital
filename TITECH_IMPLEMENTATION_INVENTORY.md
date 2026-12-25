# 25 December 2026 — current archive evidence

The current owner-supplied archive has been revalidated. See [`TITech_Implementation_Change_Report_2026-12-25.md`](TITech_Implementation_Change_Report_2026-12-25.md) and `docs/evidence/2026-12-25-platform-remediation/` for the input SHA-256, source/route discovery, dashboard theme contracts, exact test outcomes, external dependencies and production blockers. The requested identity, contact records, LinkedIn footer and official theme already exist and pass source-level gates; this delivery does not claim complete authenticated or provider-backed E2E. Preserve `productionApproved=false`.

---

# 24 December 2026 — current implementation and verification update

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

This archive-local update compares all 4,892 original archive files: 6 existing paths modified, 0 missing and 84 new evidence/report paths. It corrects the first-line shebang placement in `backend/scripts/healthcheck.js` and `backend/scripts/verify-deployment.js`. The syntax gate now passes for 2,723 JS/TS-family files. Theme audit: 97 CSS files, zero hard-coded official palette occurrences, 17 dashboard contracts. Organization/contact audits: 14/14 and 9/9. Financial static gate and RBAC gate pass. The Node-native CI sequence covered 596 tests across 47 suites with 0 failures and 0 skips; backend Jest and frontend Vitest remain blocked by absent installed test runners. Node 22.16.0/npm 10.9.2 remain below the supported Node 24.15.0/npm 11+ contract.

The current ZIP hash and public commit marker, limitations, dashboard evidence, financial golden path and exact changed files are recorded in `docs/evidence/2026-12-24-owner-directed-remediation/`. Current remote `main` tip and live Vercel/Render SHAs remain unverified. The supplied financial workflow has not been executed against MongoDB/Redis and a provider; all dashboard browser E2E and external provider UAT remain NOT RUN or BLOCKED. **Release remains NOT READY; `productionApproved=false`.**

---

# 23 December 2026 — current implementation inventory and verification update

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The uploaded source archive SHA-256 is `c5c6b63ac551b34c31cb547568d0edf533cd85f2d6d721ea6c6a04a9e59b1283` and its ZIP revision marker `93ebe649efa17fc12aae32fcf81585568f7a3639` resolves to the public GitHub commit https://github.com/JustineRobert/titech-community-capital/commit/93ebe649efa17fc12aae32fcf81585568f7a3639 (parent `d65fb64`). The extracted archive has no `.git`; live `main` pointer and deployed SHAs remain unverified.

The existing repository includes centralized official nine-colour theme tokens, light/dark support, a single locale authority, canonical routes/navigation, institution/group foundations, USSD/offline contracts, MindCare policy/discovery and UbuntuFloat agent foundations. On 23 December, the theme audit passed across 97 non-brand CSS files and 17 contracts; identity/contact, organization, financial-static, RBAC, USSD, Render contract and 41-check i18n structure passed. The focused native batch passed 60/60. Root CI accumulated 575 TAP passes before failing at missing backend Jest; backend/frontend builds fail because installed `pino`/`vite` are absent in this runtime.

This increment refreshed source/test evidence and file discovery only. It did not add executable runtime features. Database-backed institution provisioning, five distinct group lifecycles, provider-settled financial golden path, MongoDB/Redis offline sync, USSD provider UAT, MindCare clinical services, UbuntuFloat live agent/credit operations, Chat multi-user delivery and browser-verified dashboard journeys remain open or disabled as detailed in `docs/evidence/2026-12-23-platform-e2e-refresh/`. Current release: **PARTIALLY COMPLETED — TECHNICAL BLOCKERS OPEN / NOT READY**; keep `productionApproved=false`.

---

# 22 December 2026 — implementation inventory and current evidence refresh

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

**Current source artifact:** `titech-community-capital-main.zip`; SHA-256 `ddddd298880013b8e1188f6770f6dee862c445af1bedced63317739471bd0aef`. No `.git` or commit marker is present. Current remote `main` tip and deployment SHAs are NOT VERIFIED; do not use earlier archive-provenance assertions as current proof.

The source already contains canonical modules and tests for i18n, official themes, inclusive institution onboarding, group policy, USSD callback boundary, offline outbox/sync, MindCare policy and UbuntuFloat agent foundations. This update has refreshed evidence and route/folder discovery; it has **not** added runtime application features. Selected source/static tests pass, but full runtime installation/build, DB/browser/provider/financial E2E and external approvals remain blocked or unverified.

See `docs/evidence/2026-12-22-platform-enterprise-progress/` for the step-by-step source map, progress matrix, test record, dashboard/theme inventory, security/financial boundaries, deployment status and exact changed-file register. Current release: **PARTIALLY COMPLETED — TECHNICAL BLOCKERS OPEN / NOT READY**; keep `productionApproved=false`.

---

# 20 December 2026 — current-session source revalidation and security remediation

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The current owner-supplied ZIP (`7fae6fc6a56da6b08b549bb80402a4bd2448b953fc492af774102b604a573540`, no `.git`) was compared byte-for-byte before editing. This archive-local increment fills the missing FraudLog encryption module using AES-256-GCM with an HKDF-derived purpose-specific key and fail-closed secret validation; adds seven dedicated tests and a production environment-template placeholder; replaces a control-character regex in the CSV formula-injection guard with explicit leading-character scanning; extends CSV tests for tabs and CR/LF prefixes; and registers encryption/logging/CSV-export regression tests in root `test:ci`. The existing six-stage Platform Home journey, official nine-colour palette, semantic light/dark theme system and existing canonical auth, tenant, RBAC, payment, ledger and reconciliation architectures are retained.

**Evidence:** `npm run test:ci` reached 566 Node-native tests (566 PASS / 0 FAIL / 0 skipped) before the missing backend Jest executable stopped the chain. Additional CSV unit tests are 4/4. The focused journey/home/payroll/MindCare/UbuntuFloat/i18n/organization/contact suites and new FraudLog/logging tests are all green. Syntax validation parsed 2,722 JS/TS-family files. The strict enterprise remediation gate retains one warning for CommonJS export seams under the ESM package boundary. Node/npm, Pino, Jest and Vite availability prevent the full build/test chain. DB/Redis, browser E2E, live provider/settlement, ledger replay, current Git remote identity, deployment SHAs and external regulatory/partner/pilot approvals remain unverified. `productionApproved=false`.

**Step-by-step discovery, exact delta and raw test logs:** `docs/evidence/2026-12-20-current-session-revalidation/`.

---

# 19 December 2026 — payroll workflow UI and enterprise source revalidation

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied record:** ERN 80049233029029 · titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200.

The existing Payroll workspace now includes a responsive, accessible, theme-token-based employer-to-employee workflow guide based on the supplied reference image. It is explicitly display-only; provider names are not live integrations and “employees paid” is not asserted without verified provider outcomes and ledger reconciliation. Added 25 new payroll-workflow translation labels per locale (`en`, `sw`, `fr`, `ar`), a five-test Node-native contract suite and registration in the root `test:ci` chain. No separate payroll, provider, payment, ledger, tenant, authentication or theme authority was added.

Selected native suites: **175 PASS / 0 FAIL**. Structural i18n: 773 keys per locale; official theme audit: 17 dashboard contracts and 96 CSS files; organization/contact, financial static, RBAC, implementation, zero-byte and syntax gates pass. Supported runtime, full backend/frontend builds, qualified multilingual approvals, production approval, remote Git identity and deployed Vercel/Render SHAs remain blocked or unverified. Input ZIP SHA-256: `02fe8bee9026a2d47889b3fee88ddf45b18e46d7a35bdb13db34b087317dbda2`; no `.git` folder. No push, PR, deployment or live-money operation is claimed. **`productionApproved=false`.**

Detailed results and exact file discovery: [`docs/evidence/2026-12-19-enterprise-payroll-workflow/`](docs/evidence/2026-12-19-enterprise-payroll-workflow/).

---

# 19 December 2026 — multilingual API propagation, Payroll localization and full-platform source revalidation

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied organization records:** ERN 80049233029029 · titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200.

This archive-local increment extends the existing single locale authority: supported `Accept-Language` parsing and request-scoped locale resolution now run through one middleware mounted in the canonical `/api` registry; the standard API and authentication clients both send the active allowlisted UI locale. Existing locale preference persistence and authenticated account preference remain canonical. Payroll now has a registered `payroll` namespace in English, Kiswahili, French and Arabic, and its existing workspace uses `useI18n` for visible labels, actions, statuses and display counts. Missing TITechChat common resource keys are supplied in all four locales. No second router, auth, tenant, payment, ledger, reconciliation or localization authority was introduced.

Current checks: 111 distinct Node-native tests PASS across locale/request context (37), Payroll (14), EduFinance backend (17), EduFinance frontend contracts (9) and inclusive onboarding/insurer contracts (34). i18n structure 37 checks PASS with 748/748 keys per locale. Official theme audit 25 checks PASS (96 CSS files; 17 dashboard contracts); organization profile 14/14; company contacts 9/9; financial static gate PASS (12 canonical files); RBAC PASS; syntax gate parses 2,716 JS/TS-family files.

**Release is still PARTIALLY COMPLETED — BLOCKED.** Node 22.16.0/npm 10.9.2 are below Node >=24.15.0/npm >=11. Backend build fails on missing `pino`; frontend build fails because `vite` is absent. i18n production gate remains `BLOCKED_HUMAN_REVIEW` (qualified reviewer profiles, translation approvals, Arabic RTL visual acceptance and cross-locale browser E2E are missing). MongoDB/Redis, browser E2E, live provider UAT, complete EduFinance school/lender/disbursement/repayment money path, complete payroll employer/beneficiary/fee/settlement lifecycle and production deployments are not verified. Uploaded ZIP has no `.git`; base commit permalink is `15c875f3398daa40d2b6b69f2be26699b1719cac`, but latest `main` tip and Vercel/Render deployed SHAs are not independently established. No push, PR, deployment or live-money operation is claimed. `productionApproved=false`.

Detailed evidence and file-by-file discovery: `docs/evidence/2026-12-19-platform-i18n-payroll-increment/`.

---

# 18 December 2026 — EduFinance intake consent, UbuntuFloat fail-closed correction and enterprise source verification

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; not independently registry-verified here)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com  


**Input archive:** `titech-community-capital-main.zip` · SHA-256 `3b1a5c5393e4f05e763e8e35ef31227025c7f3e3dafdca13748a542202b77ddc` · ZIP comment `bc6b03969792cdcdf6a4332c957ccf9b4d9cd3c6` (archive metadata only; not a Git commit). Archive contains no `.git` directory.

**Applied:** EduFinance parent/guardian intake screen and API service now use the canonical purpose-specific consent service, bind school-specific consent to the authenticated applicant, verify consent in the application transaction, preserve idempotency and list only the applicant's applications. The data-sharing notice is limited to school-specific application and invoice-reference verification; no lender or credit bureau disclosure is implied. UbuntuFloat capability discovery now correctly disables the unmounted advance application workflow due to legacy/active agent-model mismatch and shows provider identity mapping unavailable. Added regression contracts, en/sw/fr/ar keys and semantic-token CSS. Existing nine-colour theme, logo, auth, tenant, payment, ledger and RBAC authorities are retained.

**Focused evidence:** UbuntuFloat combined module and native contract suite 25/25 pass (the 13-case npm command is a subset, not additional unique cases); EduFinance backend 17/17; EduFinance frontend 9/9; inclusive onboarding 34/34; Payroll Node-native subset 14/14; i18n native 27/27; official theme audit 25 checks; organization profile, contacts, financial static, RBAC, enterprise contract and hosting gates pass; repository syntax gate parses 2,714 JS/TS-family files. See `docs/evidence/2026-12-18-enterprise-agent-payroll-edufinance/`.

**Limitations:** actual runtime is Node 22.16.0/npm 10.9.2 instead of required Node 24.15.0/npm 11+. Backend build is blocked by missing `pino`; frontend build by missing `vite`; Jest/Vitest unavailable. i18n validation separately reports six pre-existing TITechChat common-key gaps; all 659 keys are present per locale and new non-English translations are `PENDING_HUMAN_REVIEW`. Mongo replica-set, Redis, browser E2E, provider sandbox/UAT, bank/lender/insurer partner evidence, and live financial paths are not verified. The GitHub main public page exposed only short commit id `bc6b039`; exact full SHA and correspondence with uploaded ZIP are unknown. Vercel SHA, Render SHA and backend health/readiness remain unverified.

**Release:** `NOT READY — SOURCE REMEDIATION PARTIAL`; production approval gate is blocked on protected human evidence. Keep `productionApproved=false`. No GitHub push, Vercel/Render deployment or live-money operation is claimed.

---

# 17 December 2026 — full-platform source-snapshot remediation and changed-file discovery

**Identity:** TITech Community Capital · TITECH CAPITAL - SMC LTD. · Community Finance. Stronger Together.

This update adds a tested portability improvement to the existing safe installer and aligns a sensitive SaaS billing migration preflight with the supported runtime contract. `scripts/safe-install.mjs` now falls back from POSIX `ss -ltnp` to `lsof` listener inspection without weakening the guard. If it cannot prove the PID or process command line for a protected port, it refuses installation. `scripts/process-listener-inspection.mjs` contains the pure parsers; `scripts/tests/process-listener-inspection.test.mjs` adds six regression tests; the package `test:safe-install-policy` command now includes them. The existing policy/parser suite passes 10/10.

The migration preflight in `backend/scripts/commercial/runSaasBillingMigration.js` now requires Node.js 24.15.0 or newer. Stale Node 20+ comments were aligned in the active bootstrap and bootstrap-test files. README, this inventory, platform truth and the dated evidence directory were updated. See `docs/evidence/2026-12-17-full-platform-enterprise-e2e/CHANGED_FILES.md` for the ordered file-by-file list.

The current official theme remains unchanged because its audit passes 25/25 checks: all 96 non-brand CSS files use canonical tokens and all 17 dashboard theme contracts are covered. Organization/contact profile, financial static, USSD, Render deployment-contract, RBAC, legal-branding, focused offline and syntax gates also pass as recorded in the evidence package.

This remains an archive-local increment. The source ZIP has no `.git` metadata; Node/npm are below the required runtime, dependencies and Docker are unavailable, and live GitHub/Vercel/Render identity, complete builds, MongoDB/Redis, browser E2E, full financial golden path, provider UAT and external authorizations remain unverified. No commit, push or deployment is claimed. `productionApproved=false` remains mandatory.

---

# 17 December 2026 — USSD/offline privacy-hardening increment

A targeted offline payload privacy guard is now applied to the existing browser outbox and independently to the backend offline-sync event validator. `shared/offline/sensitivePayloadPolicy.js` rejects known high-risk field names and reports only a safe field path; it is a defense-in-depth schema rule, not encryption, free-text inspection or a substitute for device trust and server authorization. Regression coverage is included in the existing offline outbox and inclusive-onboarding offline contract test files. Focused USSD/offline tests: 27/27 PASS. See `docs/evidence/2026-12-17-ussd-offline-e2e/` for source identity, command results, capabilities, blockers and rollback notes. The source ZIP has no Git metadata; supported runtime, full build, MongoDB/Redis, browser E2E, provider UAT and deployed SHA remain unverified. Existing USSD/offline feature flags remain disabled and `productionApproved=false`.

---

# 15 December 2026 — TITechChat wiring, theme consistency and inclusive-onboarding assurance increment

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

This is an archive-local source remediation against the user-supplied ZIP (SHA-256 `f47136e94d96607be6bd2cdc9fcbbb25062ead7e6ed1e978ca5f0b0434f27cd6`). The ZIP has no `.git` directory. A remote `git ls-remote` attempt could not resolve `github.com`; the current GitHub `main` SHA and remote state are therefore unknown. No branch synchronization, commit, push, merge or deployment is claimed.

**Applied:** the authenticated `/chat` route and canonical navigation entry now remain discoverable when `VITE_TITECH_CHAT_ENABLED` is unset and are hidden only when that frontend discovery flag is explicitly `false`. This flag controls discovery only. The backend `TITECH_CHAT_ENABLED` remains `false` in both backend environment examples and continues to govern operational availability. The active Chat page now uses the registered `chatSlice.js`, the ID-based active-conversation action and the existing canonical `MessagePanel`/API message actions. A missing `ConversationDetail.jsx` adapter and eight missing Chat component CSS imports were added. Chat attachment controls remain disabled. The Chat production gate now checks those stylesheet targets.

The active Chat import graph now reaches 23 local JS/JSX modules with zero unresolved relative imports. All 99 frontend CSS files parse successfully. The Chat-specific gate has **17 PASS / 2 BLOCKED**: Redis Socket.IO adapter/distributed delivery and authenticated two-user browser E2E remain unresolved. The gate remains blocked and `productionApproved=false`.

**Official themes:** all nine canonical colour values are unchanged. The refreshed theme audit passes **25/25** checks, scans **96 non-brand frontend CSS files** with zero hard-coded official palette literals, confirms all **17 dashboard theme contracts**, and finds no operating-system dark-mode overrides. The 31 `prefers-color-scheme: dark` blocks across 28 pre-existing CSS files were converted to the explicit user-selected TITech root theme contract. The eight new Chat stylesheets use existing semantic theme/state tokens. This is theme-system consistency work, not a claim that every business workflow has been redesigned or production-accepted.

**Executed checks:** focused Chat/navigation/dashboard/theme contracts **33/33**; inclusive-onboarding unit/contract tests **33/33**; organization profile gate; official company-contact gate; theme audit; RBAC security gate; financial static gate (12 canonical files); implementation gate; hosting gate; enterprise syntax gate (**2,706 JS/TS-family files parsed**); CSS parse (**99 files, zero parse errors**); Chat local import graph (**23 reachable, zero missing**); zero-byte regression (**201 baseline entries preserved, no new empty files**). The release-readiness source audit also passes but reports the runtime mismatch and repository-wide import debt.

**Inclusive partner scope:** the archive already contains refugee/host-community partner-onboarding and insurer workflow foundations. The 33 passing tests cover source-level transitions and policy contracts; they do not prove signed partner agreements, a verified field partner, an insurer appointment, underwriting/coverage authority, policy issuance, live premium settlement or regulatory approval. Refugee onboarding, insurer onboarding/operations and live-premium controls remain `false` in backend environment examples. Use legitimate institutional partners; do not represent the platform as a licensed insurer or as a regulatory approval.

**Not verified / outstanding:** environment is Node `v22.16.0` and npm `10.9.2`, below the declared Node `>=24.15.0` / npm `>=11`; no project `node_modules` are present. A full Vite production build, backend dependency-backed build, real MongoDB transaction tests, Redis adapter/distribution tests, authenticated two-user Playwright E2E, cross-tenant browser adversarial E2E, live Vercel/Render deployment and live provider settlement were not run. A source audit still reports **208 repository-wide missing local imports** outside the narrower 23-module active Chat graph; these require separate owner-scoped triage, not silent deletion. The broader institutional due-diligence/tenant-provisioning journey, member KYC/consent and governance, distinct SACCO/VSLA/Chama/ROSCA/cooperative financial lifecycles, canonical group-to-financial-account mapping, contribution/provider-settlement/financial-transaction/ledger/reconciliation golden path and persisted pilot lifecycle remain incomplete or unverified.

Official organization/contact records in the source profile are owner-supplied (ERN `80049233029029`, `titechcapital@gmail.com`, +256 `782397907`, +256 `772123546`, P.O. Box `601200`) and are not independently authenticated by this archive check. The P.O. Box is postal correspondence, not a claim about a registered office.

**Release decision: PARTIALLY COMPLETED — BLOCKED; `productionApproved=false`.** This archive update is available for review, but it has not been pushed to GitHub or deployed. Detailed logs, source report and file-by-file delta: [`docs/evidence/2026-12-15-titech-chat-discoverability-and-theme-assurance/`](docs/evidence/2026-12-15-titech-chat-discoverability-and-theme-assurance/).

---

# 15 December 2026 — Faith Giving 503 authorization-order remediation and platform assurance update

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD · **ERN:** 80049233029029  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

This archive-local increment identifies the protected Faith Giving 503 source path and corrects authorization middleware order across its 15 protected routes. A permission check now runs before the feature-availability gate; the feature remains fail-closed and was not activated. Faith Giving campaign/pledge/expense contracts pass 26/26 native tests. The 503 body size from the supplied log (334 bytes) matches the `CAPABILITY_DISABLED` response when the request and correlation IDs are standard UUIDs. The deployment's actual `TITECH_FAITH_GIVING_ENABLED` value was not available, so production configuration is not independently verified. Public campaign reads are a separate allow-listed route; pledges remain non-settled pledges and the module does not contain an end-to-end payment settlement, receipt, ledger or reconciliation engine.

TITechChat remains **12 PASS / 2 BLOCKED** at its source gate (Redis Socket.IO adapter and actual two-user browser E2E). The 9-colour official theme/light-dark theme audit passes across 88 CSS files and 17 Dashboard contracts. Organization profile (14 checks), official contact (9 checks), financial static (12 canonical files), RBAC, zero-byte regression and syntax (2,705 JS/TS files) gates pass. Group/programme/inclusive-onboarding tests pass 73/73 and navigation/Dashboard source contracts pass 35/35.

The supplied ZIP has no `.git` metadata; its SHA-256 in this execution is `187466d721119c4a09da7c735fec707fc27c6fcc101e5449882149cca7635d34`. No Git commit, remote push, merge, live deployment, browser E2E or production verification is claimed. The local runtime remains Node 22.16.0/npm 10.9.2, below the repository's Node >=24.15.0/npm >=11 requirements. Dependencies were not installed and MongoDB/Redis-backed tests were not executed.

Broader institutional onboarding, distinct SACCO/VSLA/Chama/ROSCA/cooperative financial lifecycles, canonical group-account mapping, the verified contribution-to-settlement-to-ledger-to-reconciliation path and persisted pilot lifecycle remain incomplete or unverified. Refugee/host-community and insurer source foundations do not establish partner contracts, licences, insurer appointments or regulatory permissions. Preserve `productionApproved=false`; overall decision is **PARTIALLY COMPLETED — BLOCKED**.

Detailed evidence: [`docs/evidence/2026-12-15-faith-giving-chat-enterprise-update/`](docs/evidence/2026-12-15-faith-giving-chat-enterprise-update/).

---

# 15 December 2026 — TITechChat availability and platform discoverability increment

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

**Official records in the organization profile:** ERN `80049233029029` · email `titechcapital@gmail.com` · telephone `+256782397907` · WhatsApp `+256772123546` · P.O. Box `601200` (postal correspondence only; not represented as a registered office). The uploaded certificate and contact records are owner-supplied and not independently authenticated.

The uploaded archive SHA-256 is `243964633d6f0a394c47ee6c8a040f63da0862113ceb09d4cc3e6a105ace7e1`. It has no `.git` metadata. The remote GitHub `main` lookup failed because `github.com` could not be resolved. No remote SHA, branch synchronization, commit, push, merge or deployment is claimed.

**Applied:** introduced the server-owned TITechChat availability policy/status route; made the authenticated `/chat` workspace check backend availability before loading the inbox; added a role/feature-filtered Dashboard quick-access card with server-derived unread state; and added TITechChat to the existing canonical registry-derived Platform Home service directory. The single navigation registry, canonical authenticated API, tenant context, one Socket.IO server and existing Chat models/services are retained. Group messages and private attachments remain disabled.

**Executed tests:** Chat readiness 7/7; group/government-programme/inclusive-onboarding policy suite 73/73; navigation/dashboard/service discovery 19/19; official theme audit PASS (88 CSS files, 17 dashboard contracts, zero hard-coded official palette literals); contact gate 9/9; organization profile 14/14; financial static gate PASS (12 canonical files); RBAC PASS; zero-byte regression PASS (201 baseline entries, no new unreviewed empty files); syntax gate PASS (2,705 JS/TS-family files).

**Still blocked:** Chat gate 12 PASS / 2 BLOCKED (Redis Socket.IO adapter; actual multi-user Playwright E2E). Node 22.16.0/npm 10.9.2 do not meet Node >=24.15.0/npm >=11; dependencies were not installed. Full builds, MongoDB/Redis integration, browser E2E, two-tenant adversarial verification and live Vercel/Render deployment are not verified. The broader institution onboarding, distinct SACCO/VSLA/Chama/ROSCA/cooperative lifecycles, financial account mapping, settlement/ledger/reconciliation golden path and persisted pilot lifecycle remain incomplete or unproven.

`productionApproved=false`; release remains **PARTIALLY COMPLETED — BLOCKED**. Detailed file-by-file and test evidence: [`docs/evidence/2026-12-15-enterprise-e2e-increment/`](docs/evidence/2026-12-15-enterprise-e2e-increment/).

---

# 14 December 2026 — TITechChat JSX remediation and consolidated E2E status

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The supplied archive SHA-256 is `0cda0e5e68f6d5c451e3da1b43a5c23d76025c31e2d4733028ed84cb24c827a7`. Its ZIP comment (`0c82614832d22a955b452e9bb2b8f6a3a2a5ad10`) is not treated as a verified Git commit. There is no `.git` metadata. The remote `main` lookup failed because `github.com` could not be resolved; no branch HEAD, push, merge or deployment is claimed.

**Applied:** moved the JSX-bearing Chat page from `frontend/src/pages/TITechChat.js` to `frontend/src/pages/TITechChat.jsx`; changed the canonical lazy import in `AppRoutes.jsx`; and added a positive/negative extension regression contract to the Chat production gate. The original component implementation and TITech architecture are preserved.

**Executed source checks:** Chat readiness 3/3; transaction export 9/9; government-programme tests 23/23 and contract gate 20/20; theme audit 24/24 (88 CSS files, 17 dashboard contracts, zero hard-coded official palette occurrences); company contacts 9/9; organization profile 14 checks; financial static, RBAC, implementation and zero-byte gates PASS; syntax gate 2,700 files PASS. Exact logs are in `docs/evidence/2026-12-14-titechchat-jsx-remediation/`.

**Not verified:** Vite build (Vite absent), backend build (`pino` absent), supported runtime (Node 22.16.0/npm 10.9.2 vs required Node >=24.15.0/npm >=11), MongoDB/Redis integration, multi-user browser E2E, remote GitHub SHA, Render/Vercel deployment and external approvals. The Chat production gate is **7 PASS / 2 BLOCKED**: Redis Socket.IO adapter and real two-user browser E2E. Group chat and private attachments remain fail-closed/disabled until their missing controls are implemented and proven.

The existing official nine-colour palette, circular logo, semantic light/dark themes, contacts and tagline remain intact. `productionApproved=false`; overall release remains **NOT READY**. See the detailed evidence bundle linked above.

---

# 12 December 2026 — PDM and Emyooga programme discovery update

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Official tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The supplied archive (`titech-community-capital-main.zip`, SHA-256 `617953a07139527af8da8cb1a98517564f07cf63c45119b7be3d6e11367df20a`) was extended with a persistent PDM/Emyooga programme chooser, URL-backed selection (`/programmes?programme=PDM` and `/programmes?programme=EMYOOGA`), browser-history synchronization through the existing React Router, responsive semantic-token styling and accessible list semantics for programme record counts. The canonical navigation item is labelled **Government & Community Development Programmes**. Six new source-contract tests pass; existing programme unit tests pass 13/13 and the programme source-contract gate passes 17/17.

The existing official nine-colour palette, circular logo, explicit light/dark theme and all 17 dashboard theme contracts were preserved. Theme audit: 88 CSS files scanned, zero hard-coded official palette occurrences. Organization and contact gates pass. The current source already contains a first-stage, disabled-by-default PDM/Emyooga administrative workflow with tenant-scoped models, action permissions, policy review, consent references, application review and non-posting funding-request references. It does **not** establish full seven-pillar PDM workflows, the complete Emyooga association/SACCO financial lifecycle, live PRF/seed-capital disbursement, current external programme policy authorization or government/MSC/PDMIS/PBMIS connectivity.

The archive has no `.git` metadata. Remote GitHub resolution failed, so no current remote `main` SHA, commit, push or deployment is claimed. Node 22.16.0/npm 10.9.2 are below the declared Node >=24.15.0/npm >=11 contract; dependencies, MongoDB, Redis and browser tooling are unavailable. Database integration, full builds, browser E2E and staging/production verification remain unperformed. Programme flags remain false by default and `productionApproved=false`. Detailed evidence: [`docs/evidence/2026-12-12-pdm-emyooga-e2e/`](docs/evidence/2026-12-12-pdm-emyooga-e2e/).

---

# 9 December 2026 — Render deployment-contract hardening (latest archive-local increment)

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The newly supplied archive SHA-256 is `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`; ZIP comment `334edb8b793333e9825587843e718f26b512b641` is metadata only, not a verified Git SHA. The archive contains no `.git` metadata. This increment replaced the backend's echo-only build with `check:bootstrap`, added the 31-check Render deployment contract gate and six negative/positive tests, made disabled Faith Giving responses `retryable:false`, aligned README runtime prerequisites and restored the exact Unicode seal-image path. Focused deployment tests pass 14/14; Faith Giving suites pass 18/18, 4/4 and 4/4. Theme/identity/contact, financial static, RBAC, syntax, hosting and zero-byte gates pass. `npm run check` is blocked by Node 22.16.0/npm 10.9.2; the strengthened build detects absent backend `pino`; `npm run test:ci` stops at missing backend Jest after 38 passing TAP summary blocks. Full build, database/Redis, browser E2E, live Render and financial provider tests remain unverified. The historical Render status-127 root cause is not confirmed without the complete Render log/settings. **Release remains NOT READY; `productionApproved=false`.** Exact evidence: [`docs/evidence/2026-12-09-render-deploy-contract-hardening/`](docs/evidence/2026-12-09-render-deploy-contract-hardening/).

---

# 4 December 2026 — current capability inventory overlay

The current uploaded source includes an integrated, route-mounted inclusive participant identity/consent foundation, refugee-serving partner verification, insurer institution/licence review and insurer workflow references. Partner registration/review has received transactional audit-integrity hardening in this increment. These modules remain feature-flagged and do not establish verified real-world partner, insurer, regulatory or production authority.

PensionConnect/Zamara is **not implemented** in the backend/frontend source found in this archive. A partner contract/discovery specification was added, but no live or sandbox connector exists. The group and community onboarding foundations are present, while full institution due diligence/tenant provisioning, persisted pilot lifecycle, distinct group-specific financial cycles and canonical group financial-account mapping remain open. Commercial Billing is not E2E complete from read-side presence alone. Full enterprise runtime, browser E2E, DB/Redis, provider settlement, recovery, security and external partner approvals remain open. Release remains **NOT READY** and `productionApproved=false`. See `docs/evidence/2026-12-04-integrated-enterprise-remediation/SCOPE_COMPLETENESS_MATRIX.md`.

---

---

# 30 November 2026 — current archive overlay

The 7 November historical inventory below is retained. Current delta: added authenticated `/platform` Platform Home through the active router; retained role-guarded `/platform/billing`; extended internal role-filtered service discovery; corrected Agriculture dashboard KPI counts using tenant-scoped database counts and removed browser-network ONLINE/unsupported architecture verification claims. Detailed current capability status is in `docs/administration/ADMINISTRATION_CAPABILITY_MATRIX.md` and `docs/agriculture/AGRICULTURE_GAP_REGISTER.md`. Focused tests pass 22/22; admin dashboard tests pass 9/9; full native preflight passes 397/397 across 32 groups but stops at unavailable backend Jest. Runtime is below declared engine, Vite is absent, and live DB/Redis/browser/provider workflows are not proven. Administration and Agriculture remain partial; `productionApproved=false`.

---

# TITech implementation inventory — 2026-11-07

> **Current execution overlay — 23 November 2026:** The 7 November inventory below remains a historical implementation snapshot. Current registered identity is **TITECH CAPITAL - SMC LTD.**, product **TITech Community Capital**, official tagline **Community Finance. Stronger Together.**, and operating principle **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.** The latest archive-local remediation additionally addresses ESM migration/index tooling, lease/batch handling, syntax parser mapping, guarded `npm ci` installation and API transport verification; focused remediation tests pass 29/29. The official nine-colour theme and organization profile audits pass. This does not establish live migration/index execution, runtime startup, ledger/provider/tenant E2E, build, deploy or production approval; Node/npm are below the repository engine contract and live services/dependencies are unavailable. **Release remains NOT READY; `productionApproved=false`.** See `docs/evidence/2026-11-23-enterprise-e2e-remediation/reexecution-2026-11-23-1624-UGT/CHANGED_FILES.md`.

**Historical organization label (snapshot dated 7 November 2026):** TITech Capital LTD  
**Product:** TITech Community Capital  
**Repository target:** `https://github.com/JustineRobert/titech-community-capital`  
**Executed source:** uploaded ZIP snapshot `titech-community-capital-main.zip`  
**Uploaded ZIP SHA-256:** `eee19b22910a4d35f9c1472c5a93c6d50636471fd6ff2bb0ccc4eb564c5e06ee`  
**Git branch/commit in snapshot:** unavailable; the ZIP contains no `.git` metadata.

> **Current identity update — 13 November 2026:** Current owner-supplied organization identity is **TITECH CAPITAL - SMC LTD** (ERN **80049233029029**; postal correspondence **P.O. Box 601200, Clock Tower, Uganda**), with independent documentary verification pending. This implementation inventory is retained as a dated technical snapshot; its historic organization label is not the current source of truth. The product remains **TITech Community Capital**.

## Existing platform assets identified and preserved

| Domain | Existing assets identified in the archive | Treatment in this change |
|---|---|---|
| Web application | React, Vite, React Router, shared components, existing navigation and localization | Added an EduFinance information route and navigation link within the existing router and navbar. No second app or router. |
| Backend | Express ES modules, existing API router, authentication and tenant middleware | Mounted EduFinance into the canonical API router behind existing authentication/tenant middleware. |
| Identity and security | JWT/refresh-session architecture, RBAC/permission registry, tenant authorization, feature flags, audit service, document controls | Added only applicant-owned EduFinance permissions and a dedicated applicant role; no new auth/token store. |
| Financial services | Existing loan/application surface, payment orchestration, financial transaction services, canonical ledger and reconciliation | EduFinance intake does not create a loan, initiate payment, write a ledger entry or invent balances. Future financial lifecycle must call the canonical services. |
| Community finance | Institution, tenant, group/member and operational workflows | Preserved; no replacement community finance model. |
| Refugee and host-community support | Inclusive identity/onboarding and partner-serving pathways, including alternative identity evidence support | Preserved. Any EduFinance use still requires partner-approved legal identity/guardian evidence and privacy assessment. |
| Insurance | Existing insurer onboarding, licence evidence/status, product, enrolment/premium obligation and claims concepts | Preserved. This archive-level code is not evidence that an insurer is authorized, a product is approved, or policies are being underwritten. |
| Education support | Existing education-support campaigns and partner workflows | Preserved and kept distinct from credit. Fundraising, grants and scholarships are not loans or repayments. |
| Brand system | Circular TITech logo, central theme tokens, palette and light/dark mode | Preserved all nine official colours; aligned the platform tagline and changed legacy CSS literals to semantic tokens where found. |
| Localization | Existing English, Kiswahili, French and Arabic locale structure | Added EduFinance strings with key parity. Translation quality, financial/legal language and RTL remain subject to native/human review. |
| Evidence gates | Existing static financial, organization, theme, test-discovery, runtime-import and release gate scripts | Extended platform truth and evidence artifacts; kept unknown runtime/external outcomes unproven. |

## EduFinance delivered scope

The implemented slice is **feature-flagged application intake only**. It validates an applicant-declared request, records a parent/legal guardian or authorized caregiver as applicant, keeps the student as a minimized/pseudonymous beneficiary reference, blocks declared duplicate invoice/beneficiary submissions, uses UGX only, and records an explicit initial readiness state. It is not a loan-origination system.

### Implemented files and connected surfaces

- `backend/modules/edufinance/eduFinance.policy.js` — pure field, amount, guardian, state-transition and readiness policy.
- `backend/modules/edufinance/models/EduFinanceApplication.js` — constrained application record, immutable declared request fields, hidden beneficiary/consent references and unique idempotency/duplicate indexes.
- `backend/modules/edufinance/eduFinance.service.js` — feature-flagged applicant submission and applicant-scoped retrieval; no loan/payment/ledger side effect.
- `backend/modules/edufinance/eduFinance.controller.js` and `eduFinance.routes.js` — API handling under canonical middleware and own-application permissions.
- `backend/scripts/createEduFinanceIndexes.js` — explicit index creation script requiring configured Mongo URI. It was not run against a live database.
- `frontend/src/pages/edufinance/EduFinancePage.jsx` and `edufinance.css` — informational/partner-oriented route, not an end-to-end borrower or lender portal.
- `frontend/src/App.jsx`, `frontend/src/components/Navbar.jsx`, `backend/routes/index.js`, `backend/middleware/platformPermissions.js` — existing route, nav, API and permission integration.
- `frontend/src/i18n/locales/{en,sw,fr,ar}/education.json` — EduFinance locale keys; structural parity only.
- `backend/.env.example`, root/backend package manifests — fail-closed flags and repeatable test/index scripts.

## Explicitly not delivered / not verified

- Independent verification of a school's licence, bank account, invoice or student association.
- Lender onboarding/authorization, credit policy execution, affordability decision, credit approval, offer generation or legally effective loan agreement.
- Loan-account creation/booking, provider instruction, real-money disbursement, repayment collection, loan servicing, collections, restructure or closure.
- EduFinance-specific end-to-end lifecycle, external partner contracts, provider sandbox/production proof, real school receipt and settlement evidence.
- Full refugee/host-community product activation, insurance distribution/underwriting, or regulatory permissions. Existing partner-oriented infrastructure is retained, not converted into proof of authority.
- Enterprise production deployment, independent penetration test, runtime MongoDB replica-set verification, Redis runtime verification, live backup restore or DR drill.

## Existing technical debt visible in the archive

- 248 zero-byte files remain in the supplied source snapshot. They were inventoried rather than blindly filled with stubs.
- The repository test-discovery audit identifies 26 empty legacy/non-blocking test files; no new empty tests were added.
- Runtime import audit reports 208 unresolved relative import/require candidates, while its canonical critical subset reports 0 critical missing imports and 0 mixed canonical financial boundaries. The 208 need ownership/import-graph review; they are not all proven runtime faults.
- The repository-wide source classification reports 71 mixed ESM/CJS files; the canonical finance static gate separately passes its 12-file critical surface.
- Several parallel/legacy bootstrap/app entrypoint signals remain in the source inventory. They were not wholesale deleted because the ZIP has no Git history or clean working-tree metadata to establish whether any path is user-owned or generated.

## Execution constraints

The ZIP has no `.git` directory and cannot establish branch, commit, local uncommitted state or equivalence with the public remote. The execution container is Node `22.16.0` / npm `10.9.2`; the repo requires Node `24.15.0` / npm `11.x`. There is no installed `node_modules` tree. Source/static gates and selected dependency-free tests ran; full install, app startup, frontend build, DB/Redis, full suite, E2E, security scans and recovery drills did not.


## 11 December 2026 — Government & Community Development Programme foundation

An archive-local PDM/Emyooga source foundation has been added under `backend/modules/government-programmes/` and `frontend/src/pages/government-programmes/`. It uses the existing authenticated tenant route registry, action RBAC, canonical consent check, transactional Mongoose/audit path, React route/navigation registry and official semantic light/dark theme tokens. It contains programme drafts, policy-source attestation, organisation and beneficiary review, PRF/seed-capital application draft/review and a funding-request reference only. It does **not** post to the ledger, initiate payment, confirm public funding receipt or provide an official government integration.

The PDM seven-pillar and Emyooga 18-category entries are reference catalogues based on the user-supplied brief; current official policy and effective rules still require verification. All programme flags remain false and `productionApproved=false`. Unit, source-contract, route/navigation, theme, organization, contact, RBAC, zero-byte and selected existing USSD suites passed as recorded in `docs/evidence/2026-12-11-government-programmes-implementation/`. The archive has no Git metadata; no GitHub push or Render deployment is claimed. Node/npm in this workspace are below the repository contract and dependencies were absent, so database integration, complete build and browser E2E remain blocked.

See `docs/government-programmes/README.md` and the dated [evidence package](docs/evidence/2026-12-11-government-programmes-implementation/README.md). Current active identity remains **TITech Community Capital**, registered entity **TITECH CAPITAL - SMC LTD.**, tagline **Community Finance. Stronger Together.**
