# 24 December 2026 — owner-directed source remediation and E2E revalidation

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The 24 December uploaded ZIP SHA-256 is `7d0dd916ef3f6f7eea2347119ec54206564b412aada72d807ebc7113703a06b1`. Its ZIP comment contains `7ce44eb15c670effd6b48fb0a0d06552a48f5f51`, which resolves to the public GitHub commit [7ce44eb](https://github.com/JustineRobert/titech-community-capital/commit/7ce44eb15c670effd6b48fb0a0d06552a48f5f51), parent `93ebe64`. The ZIP has no `.git`; current remote `main` tip and Vercel/Render deployment SHAs remain NOT VERIFIED.

Applied two syntax fixes: moved the shebang to line 1 in `backend/scripts/healthcheck.js` and `backend/scripts/verify-deployment.js`. The repository syntax gate now passes, parsing 2,723 JS/TS-family files. The 9-colour official theme remains in place: 97 CSS files scanned, zero hard-coded official palette literals, 17 theme contracts passing. Organization and contact audits pass (14 and 9 checks). The financial static and RBAC source gates pass. A dependency-free financial reference harness also passes its timeout/reversal/idempotency/ledger/reconciliation assertions, while explicitly recording zero real provider calls and zero real funds moved. The available Node-native test sequence records 596 PASS / 0 FAIL / 0 skipped across 47 suites.

The execution environment remains below the required Node 24.15.0/npm 11+ contract. Backend Jest and frontend Vitest are absent; backend/frontend builds are blocked by missing installed `pino`/`vite`. Database-backed financial golden-path E2E, authenticated dashboard Playwright E2E, provider settlement/UAT, live deployment SHA verification, and partner/regulatory approval remain unverified. **`productionApproved=false`; release is NOT READY.**

A byte-for-byte comparison against all 4,892 uploaded archive files found 6 modified original paths, 0 missing paths and 84 new evidence/report paths. Current file-by-file change discovery and logs: [`docs/evidence/2026-12-24-owner-directed-remediation/`](docs/evidence/2026-12-24-owner-directed-remediation/) and [`TITech_Implementation_Change_Report_2026-12-24.md`](TITech_Implementation_Change_Report_2026-12-24.md).

---

# 23 December 2026 — TITech Community Capital source and E2E verification refresh

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together. · **Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**ERN:** 80049233029029 *(owner-supplied record; not independently registry-authenticated in this run)*.

The uploaded ZIP SHA-256 is `c5c6b63ac551b34c31cb547568d0edf533cd85f2d6d721ea6c6a04a9e59b1283`. Its embedded revision marker `93ebe649efa17fc12aae32fcf81585568f7a3639` matches a public GitHub commit (`https://github.com/JustineRobert/titech-community-capital/commit/93ebe649efa17fc12aae32fcf81585568f7a3639`, parent `d65fb64`). The archive extraction has no `.git`; current `refs/heads/main` and Vercel/Render deployed SHAs are not independently re-read in this execution. Node/npm available here (22.16.0/10.9.2) are below the pinned contract (24.15.0/11+). The fresh root CI run passed 575 Node/TAP assertions before stopping at missing backend Jest; backend/frontend builds remain blocked by missing installed `pino`/`vite`. Selected focused source tests and static gates pass. Database/browser/provider E2E is not proven.

The canonical official nine-colour theme audit passes across 97 non-brand CSS files and 17 theme contracts. Product identity and contacts are checked; active tagline remains **Community Finance. Stronger Together.** Release remains **PARTIALLY COMPLETED — TECHNICAL BLOCKERS OPEN / NOT READY**; `productionApproved=false`.

Current evidence and file-by-file discovery: [`docs/evidence/2026-12-23-platform-e2e-refresh/`](docs/evidence/2026-12-23-platform-e2e-refresh/) and [`TITech_Implementation_Change_Report_2026-12-23.md`](TITech_Implementation_Change_Report_2026-12-23.md).

---

# 22 December 2026 — TITech Community Capital source and verification status

**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

This archive-local repository snapshot has been revalidated. Current ZIP SHA-256: `ddddd298880013b8e1188f6770f6dee862c445af1bedced63317739471bd0aef`. The ZIP has no `.git`; current GitHub `main` and Vercel/Render deployed SHAs are not verified. Node/npm in the execution environment (22.16.0/10.9.2) are below the pinned contract (24.15.0/11+); clean install, production builds, backend Jest and frontend Vitest are blocked by missing installed dependencies. Selected Node-native tests and static gates pass, but database/browser/provider/production E2E has not been proven. `productionApproved=false`.

The complete current source map, capability matrix, test evidence, theme/dashboard inventory, deployment state and exact documentation changes are in [`docs/evidence/2026-12-22-platform-enterprise-progress/`](docs/evidence/2026-12-22-platform-enterprise-progress/). See `TITECH_PLATFORM_TRUTH.md` for the current release boundary.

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

# 17 December 2026 — full-platform source-snapshot verification

**TITech Community Capital** · **TITECH CAPITAL - SMC LTD.** · **Community Finance. Stronger Together.**

This archive-local increment hardens the non-destructive dependency-install process: POSIX port inspection now has an `ss`/`lsof` fallback, and remains fail-closed when a protected listener's owner or command line cannot be identified. New regression tests are wired into the existing safe-install CI test command. The SaaS billing migration preflight now enforces the repository's Node.js 24.15.0+ baseline. Existing canonical authentication, tenancy/RBAC, Redis, payments, ledger, reconciliation and theme authorities were preserved.

Current source gates pass: official theme 25/25 (96 non-brand frontend CSS files and 17 dashboard contracts), organization profile 14/14, company contacts 9/9, financial static (12 canonical files), USSD contract 10/10, Render deployment contract 32/32, legal branding 13/13, and focused native suites 10/10, 13/13 and 27/27. The repository syntax gate parsed 2,714 JS/TS-family files.

**This is not a production-readiness claim.** The execution host is Node 22.16.0/npm 10.9.2, below the repository requirement Node >=24.15.0/npm >=11. The clean install, full Jest/Vitest/CI, backend/frontend production builds, Docker Compose, MongoDB/Redis integration, authenticated browser E2E, two-tenant financial golden path and live deployment-SHA verification were not run. The source ZIP has no `.git` metadata; GitHub remote lookup and direct live-service requests were blocked by network/DNS. No GitHub push or Vercel/Render deployment is claimed. Keep `productionApproved=false`.

Detailed source/deployment identity, blockers, test evidence and changed-file discovery: [`docs/evidence/2026-12-17-full-platform-enterprise-e2e/`](docs/evidence/2026-12-17-full-platform-enterprise-e2e/).

---

# 15 December 2026 — TITechChat, theme and platform assurance refresh

**TITech Community Capital** · **TITECH CAPITAL - SMC LTD.** · **Community Finance. Stronger Together.**

The archive-local remediation makes the authenticated `/chat` entry discoverable by default (frontend discovery only), fixes the active Chat page's canonical Redux/message-panel wiring, adds its missing component stylesheets, and binds older dashboard CSS dark-mode behavior to TITech's explicit user-selected theme. The backend Chat gate remains off until Redis-backed multi-instance delivery and real two-user browser E2E pass. The current official theme audit passes 25/25 checks, covers all 17 dashboard theme contracts and scans 96 non-brand CSS files with zero hard-coded official palette literals. All 99 frontend CSS files parse, and the reachable Chat import graph has 23 local modules with no missing local imports.

The 33 focused Chat/navigation/theme tests and 33 inclusive-onboarding tests pass. Overall release readiness remains blocked: the local runtime is below the repository's pinned Node/npm versions, dependencies and live MongoDB/Redis infrastructure are unavailable, browser E2E and live deployment are unverified, and broader institutional/community-finance lifecycle work remains incomplete. Refugee/host-community and insurer workflows remain partner/authorization-dependent and disabled for live operations. `productionApproved=false`.

See [`docs/evidence/2026-12-15-titech-chat-discoverability-and-theme-assurance/`](docs/evidence/2026-12-15-titech-chat-discoverability-and-theme-assurance/) for exact logs, changed-file manifest and limitations.

---

# 15 December 2026 — Latest archive-local remediation status

**TITech Community Capital** · **TITECH CAPITAL - SMC LTD** · **Community Finance. Stronger Together.**

The latest archive-local increment corrected Faith Giving's protected-route authorization order while preserving its disabled-by-default capability gate. The protected route's 503 is generated by `TITECH_FAITH_GIVING_ENABLED` when unset/false; the deployed flag value remains unverified. Faith Giving campaign/pledge/expense tests pass 26/26. The official nine-colour theme and light/dark dashboard audit passes. TITechChat's source gate remains 12 PASS / 2 BLOCKED (Redis adapter and two-user browser E2E). The wider platform remains partially implemented and is not production approved. Full runtime, database, browser, live deployment and external authorization evidence remain outstanding; `productionApproved=false`.

See [`docs/evidence/2026-12-15-faith-giving-chat-enterprise-update/`](docs/evidence/2026-12-15-faith-giving-chat-enterprise-update/) for root-cause analysis, step-by-step changed-file discovery, logs and release assessment.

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

# 14 December 2026 — owner-directed programme discovery and transaction export remediation (archive-local)

**Product:** TITech Community Capital · **Registered entity:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The uploaded archive SHA-256 is `09cc0bfab9f69aa8f457c11a421953ceb60a46b608aae6e772b8079d197ff55e`; it contains 5325 ZIP entries, 4591 regular files and 201 historical empty paths. It has no `.git` metadata, so this update is an archive-local source increment, not a verified Git commit, push or Render deployment.

This increment separates read-only PDM/Emyooga discovery from disabled administrative operations and adds the missing tenant-scoped `GET /api/transactions/export` endpoint with authorization, filter validation, a 5,000-record cap and safe CSV serialization. Focused source tests pass 19/19; the programme contract gate passes 20/20. Official theme (24 checks), contacts (9), organization profile (14), Render static deployment contract (31), financial static, RBAC static, security static, hosting (7), implementation and zero-byte gates pass. The 201-path empty-file baseline is unchanged.

The supported-runtime gate is blocked by Node 22.16.0/npm 10.9.2 versus the required Node >=24.15.0/npm >=11. `npm run build` stops at missing backend dependency `pino`; frontend Vite build, browser E2E and MongoDB/Redis integration were not run. The Render hostname did not resolve in this execution environment; dashboard settings, original exit-127 log, deployed SHA and live health/readiness remain unverified. Institutional onboarding and full financial golden path remain incomplete. `productionApproved=false`; release remains NOT READY. Detailed evidence: [`docs/evidence/2026-12-14-owner-directed-remediation/`](docs/evidence/2026-12-14-owner-directed-remediation/).

---

# 12 December 2026 — PDM and Emyooga programme discovery update

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Official tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The supplied archive (`titech-community-capital-main.zip`, SHA-256 `617953a07139527af8da8cb1a98517564f07cf63c45119b7be3d6e11367df20a`) was extended with a persistent PDM/Emyooga programme chooser, URL-backed selection (`/programmes?programme=PDM` and `/programmes?programme=EMYOOGA`), browser-history synchronization through the existing React Router, responsive semantic-token styling and accessible list semantics for programme record counts. The canonical navigation item is labelled **Government & Community Development Programmes**. Six new source-contract tests pass; existing programme unit tests pass 13/13 and the programme source-contract gate passes 17/17.

The existing official nine-colour palette, circular logo, explicit light/dark theme and all 17 dashboard theme contracts were preserved. Theme audit: 88 CSS files scanned, zero hard-coded official palette occurrences. Organization and contact gates pass. The current source already contains a first-stage, disabled-by-default PDM/Emyooga administrative workflow with tenant-scoped models, action permissions, policy review, consent references, application review and non-posting funding-request references. It does **not** establish full seven-pillar PDM workflows, the complete Emyooga association/SACCO financial lifecycle, live PRF/seed-capital disbursement, current external programme policy authorization or government/MSC/PDMIS/PBMIS connectivity.

The archive has no `.git` metadata. Remote GitHub resolution failed, so no current remote `main` SHA, commit, push or deployment is claimed. Node 22.16.0/npm 10.9.2 are below the declared Node >=24.15.0/npm >=11 contract; dependencies, MongoDB, Redis and browser tooling are unavailable. Database integration, full builds, browser E2E and staging/production verification remain unperformed. Programme flags remain false by default and `productionApproved=false`. Detailed evidence: [`docs/evidence/2026-12-12-pdm-emyooga-e2e/`](docs/evidence/2026-12-12-pdm-emyooga-e2e/).

---



---

# 10 December 2026 — enterprise E2E verification refresh (archive-local)

The current uploaded source ZIP has SHA-256 `718e1d1facaab2d9d1ec113cb025f48580046890a32b593a48a08b8f2bffd0ca` and ZIP comment `b306dab1a680d19ffdffabc75dee74bc1db2531e`. The comment is archive metadata, not independently verified Git ancestry; the ZIP has no `.git` directory. This is an archive-local verification and documentation refresh, not a GitHub push or a Render/Vercel deployment.

The current source already contains the official product/legal identity, **Community Finance. Stronger Together.**, the nine-colour TITech palette, explicit light/dark theme runtime, 87 CSS files using semantic tokens, 17 dashboard theme contracts, and the supplied LinkedIn group in the accessible common footer. These were validated and preserved rather than duplicated. The active application source has no `BUILD LESS. PROVE MORE` tagline occurrence.

Fresh source/static checks passed for the theme, company contacts, organization profile, financial static controls (12 canonical files), RBAC, hosting, Render deployment contract, implementation gate, 2,682-file syntax parse and zero-byte regression policy. The 201 empty-file baseline remains: 189 owner/Git-history reviews, 10 successor-confirmation cases, one generated build-hash artifact pending a successful build and one intentional marker. The 33 inclusive-onboarding tests passed. The root CI preflight executed 499 passing TAP test executions across 38 result blocks (0 failed, 0 skipped), then stopped because backend Jest is absent.

The full build and check remain blocked by this executor's Node 22.16.0/npm 10.9.2 versus the repository requirement Node >=24.15.0/npm >=11; backend `pino` is also absent because packages are not installed. The institution-level SACCO registration UI/API remains unmounted pending tenant/RBAC/consent/approval/account-mapping integration. Render settings, live health/readiness, GitHub remote SHA, browser E2E, MongoDB/Redis financial execution, provider settlement, backup/restore, independent security/legal review and external approvals are not verified. The Render exit-127 root cause remains unconfirmed. Master gate: `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`, 23 unresolved blockers, `productionApproved=false`.

Detailed evidence: [`docs/evidence/2026-12-10-enterprise-e2e-verification-refresh/`](docs/evidence/2026-12-10-enterprise-e2e-verification-refresh/). **Release: NOT_READY_FOR_PRODUCTION.**

> **10 December 2026 — owner-directed organization/social-channel and inclusive-platform verification update:** The supplied archive SHA-256 is `63d1364abd4c4db7f11c006cbef61a3e308682844773f833099c384569304391`; ZIP comment `6e0d9d3b8960d066c273fc54b322557f93615358` is archive metadata, not independently verified Git ancestry. The archive contains no `.git` directory. The registered organization profile already contains TITECH CAPITAL - SMC LTD, ERN 80049233029029, the user-supplied email, phone, WhatsApp and P.O. Box 601200; the active product tagline already reads **Community Finance. Stronger Together.** The provided LinkedIn group has now been added to the canonical organization profile/brand contract and displayed as an accessible, secure external link in the shared application footer. The official theme audit passes with all nine palette colours, light/dark modes, 87 CSS files and 17 dashboard contracts; no palette or dashboard rewrite was necessary. Refugee/host-community and insurer onboarding routes are already wired and their 33 focused backend unit tests pass; the feature flags and external authorization boundaries remain fail-closed. The legacy SACCO registration UI/API remains unmounted pending canonical tenant, RBAC, consent, draft storage and ledger-account integration. The selected source/static checks pass, but `npm run check` is blocked by Node 22.16.0/npm 10.9.2 (repository requires Node >=24.15.0/npm >=11); no package dependencies are installed, so Vite/Jest/lint/build/browser E2E and live database/provider tests were not run. **`productionApproved=false`; release remains NOT READY.** No GitHub push, Render deployment, insurer authorization, partnership or production pilot is claimed. See [`docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/`](docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/).

# 9 December 2026 — Render deployment-contract hardening (latest archive-local increment)

**Product:** TITech Community Capital · **Registered organization:** TITECH CAPITAL - SMC LTD. · **Tagline:** Community Finance. Stronger Together. · **Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

The newly supplied archive SHA-256 is `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`; ZIP comment `334edb8b793333e9825587843e718f26b512b641` is metadata only, not a verified Git SHA. The archive contains no `.git` metadata. This increment replaced the backend's echo-only build with `check:bootstrap`, added the 31-check Render deployment contract gate and six negative/positive tests, made disabled Faith Giving responses `retryable:false`, aligned README runtime prerequisites and restored the exact Unicode seal-image path. Focused deployment tests pass 14/14; Faith Giving suites pass 18/18, 4/4 and 4/4. Theme/identity/contact, financial static, RBAC, syntax, hosting and zero-byte gates pass. `npm run check` is blocked by Node 22.16.0/npm 10.9.2; the strengthened build detects absent backend `pino`; `npm run test:ci` stops at missing backend Jest after 38 passing TAP summary blocks. Full build, database/Redis, browser E2E, live Render and financial provider tests remain unverified. The historical Render status-127 root cause is not confirmed without the complete Render log/settings. **Release remains NOT READY; `productionApproved=false`.** Exact evidence: [`docs/evidence/2026-12-09-render-deploy-contract-hardening/`](docs/evidence/2026-12-09-render-deploy-contract-hardening/).

---

> **9 December 2026 — owner-directed identity, dashboard-theme and release-evidence refresh (uploaded archive):** This update was applied to the supplied source archive with SHA-256 `0650ba33b5361b63d6330043e3ac12f75ded0f89fbcdf50406db9a179488747f`; the ZIP comment contains marker `a6667a49fc1d71703f74b80189cb7fe7adbb4a7b`, which is archive metadata and is **not independently verified as the remote GitHub `main` SHA**. The archive has 4,418 regular files, 201 zero-byte files, no `.git` directory and no installed `node_modules`. Official identity, contact and nine-colour light/dark theme contracts were revalidated: all 9 palette values match, 87 frontend CSS files use shared tokens, 0 hard-coded palette literals were found in those files, and 17 dashboard theme contracts pass. Targeted source/contract suites passed; the dependency-free portion of `npm run test:ci` passed 485/485 executions across 35 batches, then stopped because backend Jest is not installed. Node 22.16.0/npm 10.9.2 are below the project requirement (Node >=24.15.0/npm >=11). Vite build, ESLint, browser E2E and database-backed tests remain unverified. The master gate still reports 23 blocking rows; the legacy SACCO onboarding page/API remain unmounted pending canonical tenant/RBAC/consent/ledger integration; **`productionApproved=false` and release remains NOT READY**. No GitHub push or deployment is claimed. See [`docs/evidence/2026-12-09-owner-directed-platform-update/`](docs/evidence/2026-12-09-owner-directed-platform-update/).

> **9 December 2026 — archive-local zero-byte regression prevention and E2E reassessment:** The supplied ZIP identifies revision `99bdcf6270130f62286b0c0c69b5639abaaf0df0` in its archive comment (the public GitHub commit page for that SHA describes the 8 December reassessment); its SHA-256 is `93553fb2fe9488e7e304c4051457b6491707b17ca016711d585b2b9be8b2daf0`, and it contains no `.git` directory. The official product/legal identity and tagline **Community Finance. Stronger Together.** remain correct. The official theme audit passes across 87 CSS files and 17 dashboard theme contracts. The unmounted legacy SACCO form no longer stores institution/representative/identity draft data in browser storage; a native privacy guard test keeps it unmounted until a governed workflow exists. Added an exact 201-path zero-byte baseline, a no-new-empty-file regression gate and four native tests; the gate passes with zero unreviewed empty files. The full dependency-free portion of `npm run test:ci` executed **485 native test cases across 35 batches with 0 failures and 0 skips**, then stopped when backend Jest was not installed. The focused 71-case onboarding/group/startup/Golden-Money/zero-byte/identity/privacy set also passed independently (overlapping with the root preflight, not additive). Finance, RBAC, company/contact, theme, syntax and canonical financial import gates pass. However 189 empty paths remain under owner/Git-history review; Node/npm are below the required versions and Vite/Vitest/Jest/ESLint dependencies are absent. The legacy SACCO page/API is not mounted; MongoDB/Redis/browser E2E, provider settlement, full reconciliation, independent security and external partner/legal/regulatory approvals remain unverified. Enterprise master gate: 23 blockers; **`productionApproved=false`; release NOT READY.** No GitHub push or production deployment is claimed. See [`docs/evidence/2026-12-09-e2e-remediation/`](docs/evidence/2026-12-09-e2e-remediation/).
> **8 December 2026 — archive-local enterprise reassessment and zero-byte documentation remediation:** The owner-supplied archive was re-inspected (SHA-256 `a210c3eb3d1b58d8cb1ea0987a3c7ccf888ab5946d16cf9b8edb3a32fdb7d33a`; 4,368 source files; no `.git` directory). Product identity remains **TITech Community Capital**; registered entity remains **TITECH CAPITAL - SMC LTD.**; active tagline remains **Community Finance. Stronger Together.** The official nine-colour palette and existing light/dark theme system already pass their platform-wide source audit, so no competing theme or dashboard redesign was introduced. Five empty onboarding/retry documents were authored from current canonical repository contracts (new controlled documentation, not recovery of historical content), and the incomplete KYC/AML guide was rewritten to remove one-size-fits-all identity assumptions and unsupported compliance claims. The zero-byte inventory command now falls back to the repository's historical 206-path register, re-scans the archive and emits a per-file disposition report; it records five authored documents, 10 preserved paths with verified canonical successors, one intentional `.gitkeep`, one build-hash file held for a future verified build, and 189 paths still requiring owner/Git-history review. The root dependency-free CI preflight executed 479 passing test runs across 34 batches (zero failures/skips) before stopping at missing backend Jest. The supported runtime is still Node `>=24.15.0`/npm `>=11`, while this runner has Node `22.16.0`/npm `10.9.2`; Vite, Vitest, Jest, MongoDB/Redis runtime integration, browser E2E, live payment settlement, live bank/insurer/pension connections and production approval remain blocked or unverified. **`productionApproved=false`; no GitHub push or production deployment is claimed.** See [`docs/evidence/2026-12-08-enterprise-reassessment/`](docs/evidence/2026-12-08-enterprise-reassessment/).

> **30 November 2026 — Platform Home route and Agriculture KPI truth increment:** Product: **TITech Community Capital** · Legal organization: **TITECH CAPITAL - SMC LTD.** · ERN: **80049233029029** · P.O. Box: **601200** · Email: **titechcapital@gmail.com** · Telephone: **+256782397907** · WhatsApp: **+256772123546** · Tagline: **Community Finance. Stronger Together.** · Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.** The uploaded `titech-community-capital-main(4).zip` was unpacked and compared file-by-file with the working tree; its SHA-256 is `a01cb18b7cf87945b2d9a4aacc894c3e6ccaa30eea41e8eb47ef9a308ac390dc`, and it has no `.git` directory. Added `/platform` to the active authenticated React Router and created Platform Home from the existing role-filtered navigation registry. `/platform/billing` remains its own existing protected read-only Billing Control Centre route. Internal service links use separate `platformDiscovery` metadata; public discovery was not broadened. Agriculture resource KPIs now use a tenant-scoped full `countDocuments` result distinct from the capped list response; dashboard availability derives from API resource responses rather than `navigator.onLine`, and missing totals remain unavailable. The dashboard refresh aborts stale requests and no longer claims “Verified architecture.” Focused Platform/navigation/Agriculture tests pass **22/22**; admin dashboard contracts pass **9/9**. The root native CI preflight completed **397/397 tests across 32 groups** and then stopped at backend Jest because `backend/node_modules/jest` is absent. Theme audit passes across 85 CSS files with zero hard-coded official palette occurrences; organization, contact, RBAC, financial static and repository syntax (2,644 files) gates pass. The enterprise master gate remains `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`: **23 unresolved blocking rows**, `productionApproved=false`. Node 22.16.0/npm 10.9.2 are below Node >=24.15/npm >=11; Vite is unavailable so frontend build is blocked; live MongoDB/Redis, browser E2E, provider settlement, ledger/reconciliation, security assessment, backup/restore and external legal/regulatory/insurer/partner approval remain unverified. The full administration control plane and full Agriculture lifecycle are not complete. No Git push or deployment is claimed. See `docs/evidence/2026-11-30-admin-platform-agriculture-remediation/` and the new administration/platform/agriculture reports.

> **29 November 2026 — SaaS billing zero-byte source remediation and domain foundation:** The latest user-supplied repository ZIP was re-inspected locally; it contains no `.git` metadata, so this is an archive-local source update and cannot establish branch/commit ancestry, GitHub push, CI remote status or deployment. All 22 originally reported zero-byte files under `backend/commercial/` now contain implementation source, including versioned plan, tenant-scoped subscription, entitlement and invoice schemas/services, transaction-aware repositories, server-resolved invoice draft rules, snapshot/idempotency controls, fail-closed runtime flags and a read-only migration evidence verifier. A focused 86-case unique test set passes: 17 new SaaS billing foundation/migration-verifier tests, 55 existing commercial unit tests, 10 billing read API/dashboard route-contract tests and 4 organization/contact regressions. Empty historical commercial test placeholders were explicitly excluded from Jest discovery and remain marked NOT IMPLEMENTED, not counted as tests. The three billing dashboards (`/platform/billing`, `/settings/billing`, `/finance/billing-operations`) and their GET-only `/api/v1/billing` API are preserved as read-only. No write API is registered yet; payment allocation, provider callback/settlement, refunds, credit notes, collections, invoice PDFs/receipts and browser/database E2E are not complete. Invoice generation now requires server-side price/usage resolvers and an approved tax policy; no price or tax rate was invented. Live collection, refunds, automated collections and production billing-ledger posting remain disabled, with `productionApproved=false`. The official product identity, legal-entity display, circular logo, nine-colour palette, light/dark themes and tagline **Community Finance. Stronger Together.** are preserved; the previously implemented public landing-page discovery work was not regressed. Runtime is Node 22.16.0/npm 10.9.2 against required Node >=24.15.0/npm >=11; frontend Vite build, dependency-backed Jest/lint, MongoDB/Redis integration and browser E2E are blocked/not run. No real payment, settlement, tax compliance, partner authorization or production approval is claimed. See [`docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md`](docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md), [`docs/billing/BILLING_RELEASE_READINESS.md`](docs/billing/BILLING_RELEASE_READINESS.md) and [`docs/evidence/2026-11-29-saas-billing-remediation/EXECUTION_SUMMARY.md`](docs/evidence/2026-11-29-saas-billing-remediation/EXECUTION_SUMMARY.md).

> **29 November 2026 — Enterprise remediation and MindCare discovery increment:** The latest user-supplied source ZIP (`titech-community-capital-main(2).zip`) was unpacked and inspected locally. It contains no `.git` metadata, so no Git branch, commit or working-tree equivalence can be claimed. The official identity was already correctly configured as product **TITech Community Capital**, organization **TITECH CAPITAL - SMC LTD**, ERN **80049233029029**, contact **titechcapital@gmail.com**, telephone **+256782397907**, WhatsApp **+256772123546**, postal correspondence **P.O. Box 601200**, and tagline **Community Finance. Stronger Together.** Existing nine-colour palette, circular logo, and light/dark theme contract were preserved; the official theme audit passes across 83 non-brand CSS files. A public **TITech MindCare** discovery page and product-catalogue route were added with explicit non-clinical and non-emergency boundaries; a separate fail-closed capability policy and default-off configuration now gate wellness, community, directory, appointments, clinical care, telehealth, crisis operations and minor access. The page stores or submits no health information. Existing refugee/host-community onboarding, partner verification and insurer workflows were retained; inclusive-onboarding tests pass 27/27. Existing billing workspaces remain read-only and their tests pass 10/10; 22 canonical commercial write-side files remain empty, so invoice issuance, subscription mutation, provider payment, settlement and billing-ledger writes are not claimed. The dependency-free stages of root CI completed 365/365 native tests across 30 suite groups before backend Jest was blocked by absent dependencies; focused MindCare/route tests pass 18/18. Financial static, RBAC, theme, organization, contact, implementation and hosting gates pass; the enterprise master gate still reports 23 unresolved blocking rows, and eight P0/P1 release gates remain open. Runtime remains Node 22.16.0/npm 10.9.2 against required Node >=24.15.0/npm >=11, and dependencies/MongoDB/Redis/browser tooling are absent; full frontend build, backend Jest, real-browser/database/payment E2E and recovery validation remain blocked. No live insurer authorization, licensed facility, clinical operations, provider settlement, GitHub push or deployment is claimed. **`productionApproved=false`; release remains NOT READY.** See [`docs/evidence/2026-11-29-enterprise-remediation/EXECUTION_REPORT.md`](docs/evidence/2026-11-29-enterprise-remediation/EXECUTION_REPORT.md) and [`docs/mindcare/MINDCARE_IMPLEMENTATION_STATUS.md`](docs/mindcare/MINDCARE_IMPLEMENTATION_STATUS.md).

> **28 November 2026 — Official company contact and legal-surface reconciliation:** The owner-provided archive (`titech-community-capital-main.zip`, SHA-256 `496c72ad83c0f620049f5d8cb4fc052aa4cd00b3fa636124cad9c1f86b65a42b`) was inspected locally; it contains no `.git` metadata, so this is an archive-local change and does not claim a GitHub push. A shared frontend contact source now derives the public email, main telephone, WhatsApp link and postal correspondence address from `branding/TITECH_ORGANIZATION_PROFILE.json`. Legal/privacy/terms/disclaimer views and their document variants now use those canonical values instead of stale, unverified privacy/DPO aliases and an unrelated phone number. A new company identity/contact regression gate is wired into the root `check` and `test:ci` scripts. The official product identity remains **TITech Community Capital**; registered organization remains **TITECH CAPITAL - SMC LTD**; tagline remains **Community Finance. Stronger Together.** The existing nine-colour circular-logo/light-dark theme contract was preserved and re-audited (9 palette values; 83 non-brand CSS files consume shared tokens). Verification: 355 dependency-free CI cases passed with 0 failures before the pipeline stopped at missing backend Jest; focused organization/contact tests pass 2/2; theme, organization, financial-static, RBAC and 2,631-file syntax gates pass. Full Node 24.15+/npm 11 install, Vite/Vitest/Jest build/tests, browser E2E, MongoDB/Redis, provider settlement, reconciliation, restore, regulatory and pilot evidence remain unavailable or unverified. There are 23 open enterprise readiness rows; billing write-side source still contains 22 empty commercial files. **`productionApproved=false`; master gate remains `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`.** See [`docs/evidence/2026-11-28-official-brand-contact-remediation/EXECUTION_REPORT.md`](docs/evidence/2026-11-28-official-brand-contact-remediation/EXECUTION_REPORT.md).

> **28 November 2026 — Platform E2E reassessment and billing-route CI correction:** The current uploaded archive was re-audited (SHA-256 `750ff2977c71fc8e4d980cdf427f8ddc64dd4c8c2ae73c2d410e24a64507d955`; 4,175 regular files; no `.git` metadata). Official identity, current tagline, owner-supplied contacts, nine-colour palette and centralized light/dark tokens remain correct; the theme audit passes across 83 non-brand CSS files. The dependency-free CI preflight exposed an outdated navigation contract for the three existing billing routes; `scripts/tests/navigation-routes-contract.test.mjs` now includes those destinations and asserts their role guards, passing 5/5. The root CI preflight then completed 353 native tests with zero failures before it stopped at the missing Jest executable. SaaS billing remains read-only (three dashboards, nine GET routes; 22 commercial write-side files are empty); Referral remains unmounted/module-incompatible; TITechChat remains blocked on all eight integration/E2E gates. Node 22.16.0/npm 10.9.2 are below the declared engines, dependencies/MongoDB/Redis/browser tools are absent, and Vite/Vitest/Jest/browser/financial provider/restore/partner/legal/security evidence remains blocked. The syntax gate parses 2,628 JavaScript/TypeScript-family files; the enterprise master gate reports 23 unresolved blockers and the critical-gate contract retains eight open P0/P1 gates. **Release remains NOT READY; `productionApproved=false`.** No live provider activity, production deployment or GitHub push is claimed. See [`docs/evidence/2026-11-28-platform-e2e-execution/EXECUTION_REPORT.md`](docs/evidence/2026-11-28-platform-e2e-execution/EXECUTION_REPORT.md) and [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md).

> **27 November 2026 — SaaS billing dashboard and read-only API increment:** The uploaded archive has now been extended with role-protected `/platform/billing`, `/settings/billing` and `/finance/billing-operations` dashboards, a read-only billing API mounted on the canonical `/api/v1` router, tenant scoping from the authenticated JWT, route-specific billing RBAC, paginated allowlisted invoice/subscription/payment projections and currency-separated invoice totals/receivables ageing. The dashboards use the existing circular logo and official nine-colour light/dark theme tokens; the active tagline remains **Community Finance. Stronger Together.** The new billing read-model and dashboard contract suite passes **10/10** (six service tests and four UI-contract tests) and the release checks are recorded under [`docs/evidence/2026-11-27-billing-read-model/`](docs/evidence/2026-11-27-billing-read-model/). This is a **read-only visibility increment**, not a complete billing lifecycle: 22 canonical commercial model/repository/service files were empty in the source archive, no invoice issuance, subscription mutations, payment initiation, provider settlement, journal posting, refunds, PDF/receipt generation or reconciliation writes are enabled, and no browser E2E or database-backed validation was possible. The runner is Node 22.16.0/npm 10.9.2 against Node >=24.15.0/npm >=11; dependencies and MongoDB/Redis were unavailable. The ZIP had no Git metadata and remote GitHub access failed; no push or deployment is claimed. **Release remains NOT READY; `productionApproved=false`.** See [`docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md`](docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md) and [`docs/billing/BILLING_RELEASE_READINESS.md`](docs/billing/BILLING_RELEASE_READINESS.md).

> **27 November 2026 — Enterprise archive reassessment and release evidence refresh:** This execution re-opened the owner-uploaded `titech-community-capital-main.zip` (SHA-256 `1dd9d88a91532b3b6447bc8e815b62fafb3e9fd60fd372fa57b497c8c2ffb1a6`) and reran the available source, theme, organization, financial, RBAC, syntax, release and dependency-free tests. The official product is **TITech Community Capital**; registered organization display is **TITECH CAPITAL - SMC LTD**; active tagline is **Community Finance. Stronger Together.**; financial principle is **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.** Owner-supplied company details in the profile are ERN **80049233029029**, email **titechcapital@gmail.com**, telephone/WhatsApp **+256782397907** and **+256772123546**, and postal correspondence **P.O. Box 601200**; the repository correctly records the registration evidence as not independently authenticated. The nine-colour palette, circular logo and light/dark theme contracts pass; the theme audit covers 82 non-brand frontend CSS files. The dependency-free root CI preflight completed 27 batches / 343 tests with zero failures before backend Jest could load. Full release remains **NOT READY**: the runner is Node 22.16.0/npm 10.9.2 against Node >=24.15.0/npm >=11, the ZIP has no Git metadata, GitHub DNS access failed, dependencies/MongoDB/Redis/Docker are unavailable, frontend Vite/Vitest and backend Jest could not run, and no live financial/provider/settlement/tenant/browser/recovery or external approval evidence was produced. **`productionApproved=false`.** No backend/frontend business-logic source was changed in this pass; the changes are the dated evidence package, platform-truth refresh and this README entry. See [`docs/evidence/2026-11-27-comprehensive-enterprise-e2e/EXECUTION_REPORT.md`](docs/evidence/2026-11-27-comprehensive-enterprise-e2e/EXECUTION_REPORT.md) and [`FOLDER_FILE_DISCOVERY.md`](docs/evidence/2026-11-27-comprehensive-enterprise-e2e/FOLDER_FILE_DISCOVERY.md).

# TITech Community Capital

> **23 November 2026 — Tenant-aware group creation, secure in-app invitation and brand reconciliation:** This archive-local update repairs the canonical Create New Group wizard to use Information → Members → Preview → Confirmation and one idempotent Group aggregate save for the group, creator membership, pending in-app invitations and audit history. Backend tenant context now comes only from the authenticated persisted user and an active tenant record; invitees are normalized, unique, active same-tenant accounts with supported roles. An authenticated tenant invitation redemption route/page uses the existing hashed invitation model and a MongoDB transaction. Group invitation expiry, revocation and safe reissue are recorded in the canonical aggregate. The Faith & Community Giving manager suppresses duplicate initial fetches from React StrictMode, while its protected 503 remains intentionally fail-closed because `TITECH_FAITH_GIVING_ENABLED=false`; `/api/v1/ready` is a separate readiness result. The official product remains **TITech Community Capital**, the configured organization **TITECH CAPITAL - SMC LTD**, and tagline **Community Finance. Stronger Together.** The circular logo, official nine-colour palette and explicit light/dark themes are preserved. Native group/security, migration, organization, dashboard and Faith Giving contracts pass; the Vite/Vitest/Jest suites and real MongoDB/Redis/browser E2E remain blocked because this runner has Node 22.16.0/npm 10.9.2 and dependencies are absent. **`productionApproved=false`; release remains NOT READY.** The supplied ZIP has no `.git` metadata; no remote push or deployment is claimed. See [`docs/evidence/2026-11-23-titech-community-capital-remediation/EXECUTION_REPORT.md`](docs/evidence/2026-11-23-titech-community-capital-remediation/EXECUTION_REPORT.md) and [`FILE_CHANGE_DISCOVERY.md`](docs/evidence/2026-11-23-titech-community-capital-remediation/FILE_CHANGE_DISCOVERY.md).

> **23 November 2026 — Migration/index tooling, install safeguards and transport-verifier remediation:** This archive-local re-execution corrected native-ESM migration/index CLI loading, added a compatibility loader for historical CommonJS migration files, made index-creation failures propagate, strengthened migration claim/lease/checksum state handling, corrected the enterprise syntax parser mapping, added a non-destructive port/process guard for reproducible `npm ci` installation, and hardened the production API contract verifier to validate health/readiness payloads rather than HTTP status alone. The focused remediation suite passes **29/29**; the repository syntax gate parses **2,613** JavaScript/TypeScript-family files, and current official-theme (9 colours / 81 CSS files), organization-profile, financial static (12 canonical files), RBAC static and merge-conflict checks pass. This does **not** establish a live database migration, MongoDB index creation, authenticated tenant E2E, financial ledger replay, provider settlement, browser E2E, deployment transport or production readiness. The supplied archive has no `.git` metadata. The available Node 22.16.0/npm 10.9.2 runtime is below the declared Node >=24.15.0/npm >=11.0.0 contract; no dependency installation occurred. npm registry DNS was unavailable, so six independent current dependency audits are blocked and no vulnerability count is claimed. MongoDB, Redis, Docker, Vercel and a configured production API endpoint are unavailable. The production approval gate correctly remains BLOCKED and `productionApproved=false`. **Release remains NOT READY.** Detailed evidence and exact file discovery are under [`docs/evidence/2026-11-23-enterprise-e2e-remediation/reexecution-2026-11-23-1624-UGT/`](docs/evidence/2026-11-23-enterprise-e2e-remediation/reexecution-2026-11-23-1624-UGT/).

> **21 November 2026 — Multilingual human-review governance and Chat integration discovery:** The uploaded archive has been inventoried and its English/Kiswahili/French/Arabic resources have been re-counted at 602 keys per locale (1,806 target entries; structural parity 100%). A hash-bound human-review policy engine, three locale review queues, critical two-reviewer plus independent domain-approval rules, English-fallback diagnostics, Arabic placeholder isolation/plural helpers, and fail-closed i18n/Chat readiness gates are now included. The dependency-free native i18n, locale-preference, human-review and Chat-gate tests pass **37/37**; the official theme audit (78 CSS files), organization-profile gate and 2,586-file syntax gate pass. This is **not** native linguistic approval and the authenticated reviewer workbench/audit persistence is not implemented. The existing Chat source is disconnected and has unsafe legacy integration points, so no legacy route or independent Socket.IO server was mounted; the Chat gate remains **BLOCKED** pending canonical tenant-safe integration and multi-user browser E2E. The archive has no `.git` metadata; no commit, push or deployment is claimed. Available Node 22.16.0/npm 10.9.2 are below required Node >=24.15.0/npm >=11, and dependencies, MongoDB, Redis and browser automation are unavailable. **Release remains NOT READY; `productionApproved=false`.** See [`TITech_I18N_Qualified_Human_Review_E2E_Report.md`](TITech_I18N_Qualified_Human_Review_E2E_Report.md), [`docs/i18n/`](docs/i18n/), [`docs/communication/`](docs/communication/) and [`reports/i18n-human-review/2026-11-21-1146Z/`](reports/i18n-human-review/2026-11-21-1146Z/).


> **20 November 2026 — Agriculture, Payroll, Faith Giving and partner-capability remediation:** The current archive-local pass fixes the public Faith & Community Giving read-route gate (public campaign GETs are read-only and no longer depend on the tenant write flag), adds a safe MongoDB dependency-unavailable response, resolves the prior Agriculture settlement `tenantIdObj` reference, adds audited producer/farm/buyer review transitions and delivery quantity controls, and introduces Payroll batch submission/independent approval, exact currency totals, raw-body webhook signatures and approved-only processing. Focused native tests pass **83/83**. The official nine-colour theme and organization profile gates pass; the active brand remains **TITech Community Capital**, **TITECH CAPITAL - SMC LTD**, **Community Finance. Stronger Together.** The Meetings, inclusive refugee/host-community and insurance partner modules were preserved and their selected policy contracts tested; Daily credentials and refugee/insurer enablement flags remain off. Faith Giving public discovery is read-only; pledges remain non-payment commitments/in-kind offers and write routes remain disabled. The supplied ZIP has no `.git` metadata, and no commit, GitHub push or deployment is claimed. Node 22.16.0/npm 10.9.2 are below the required Node >=24.15.0/npm >=11; dependencies, MongoDB, Redis and Docker are unavailable, so full builds, Jest, real DB-backed E2E, browser E2E, provider/ledger reconciliation, disaster recovery and external partner/regulatory approval remain blocked or unverified. **Release is NOT READY; `productionApproved=false`.** See [`docs/evidence/2026-11-20-enterprise-community-remediation/EXECUTION_REPORT.md`](docs/evidence/2026-11-20-enterprise-community-remediation/EXECUTION_REPORT.md), [`CHANGESET_FILE_DISCOVERY.md`](CHANGESET_FILE_DISCOVERY.md), and [`docs/engineering/AGRICULTURE_PAYROLL_RELEASE_READINESS.md`](docs/engineering/AGRICULTURE_PAYROLL_RELEASE_READINESS.md).

> **20 November 2026 — core dashboard brand consistency and verification update:** The active Platform Administration, community Dashboard, Groups directory, Members directory and Agriculture dashboard now render the registered organization name, product name and official tagline from the single canonical frontend brand contract. Their brand lockups wrap safely on narrow layouts and continue to use the established TITech theme tokens; the existing circular logo, nine-colour palette and light/dark theme are preserved. A new dashboard-brand contract suite verifies the five active surfaces and the official organization contact/profile values. The combined dependency-free unit/source-contract run passes **145/145**; the repository syntax gate parses **2,578** JavaScript/TypeScript-family files, and the official theme, organization profile, financial static, RBAC, performance, hosting and control-plane contract checks pass. The source bundle is the uploaded archive with SHA-256 `3519738730b835088f16effc4df71791d3472614f9cd3eb7cdd2313f6beb599d`; it has no `.git` directory. The available Node 22.16.0/npm 10.9.2 runtime is below the required Node >=24.15.0/npm >=11.0.0 baseline, so clean dependency installation, backend/frontend builds, live MongoDB/Redis startup, database-backed ledger replay, browser E2E, provider settlement, restore drills, independent security review, external legal/regulatory/partner approval and a real institutional pilot remain unverified. **All eight P0/P1 release gates remain open; release remains NOT READY and `productionApproved=false`.** See [`docs/evidence/2026-11-20-e2e-remediation/`](docs/evidence/2026-11-20-e2e-remediation/) for exact commands, results, limitations and file-by-file change discovery.

> **19 November 2026 — Group invitations, group-wallet security and contribution capability remediation:** The archive-local source update corrects canonical tenant ObjectId resolution for group-wallet reads, separates financial visibility from ordinary group access, returns an explicit unprovisioned-account state instead of a false missing-group or fabricated balance, adds partial invitation batch results and server-side contribution capability/instruction boundaries, corrects Agriculture tenant context, and includes dependency-aware platform readiness evaluation. Targeted dependency-free suites pass 111/111 and the official theme, organization profile, financial static, RBAC and repository syntax gates pass. Faith Giving and Education remain intentionally disabled behind feature gates; contribution initiation remains safely disabled pending a verified group financial account, authorized provider integration and settlement verification. Full Jest integration, Vite/backend builds, database-backed request replay, browser E2E and deployment verification are blocked because this source archive lacks Git metadata/dependencies/infrastructure and the available Node/npm runtime is below the supported baseline. No payment, data migration, push or deployment is claimed. **Release remains NOT READY; `productionApproved=false`.** See [`docs/evidence/2026-11-19-group-finance-remediation/`](docs/evidence/2026-11-19-group-finance-remediation/).


> **17 November 2026 — Header discovery, logger contract and startup failure handling remediation:** This archive-local implementation adds responsive Products and Services discovery menus derived from the canonical navigation registry, retains actual registered destinations and redirects unauthenticated users to the existing login route with their intended destination preserved. It also normalizes both Pino object-first and legacy message-first logger calls, adds bounded recursive redaction for structured values, JSON-like strings, database connection URLs, bearer tokens and nested error causes, and prevents ordinary startup rejection handlers or graceful-signal hooks from overwriting a non-zero failure status. The dependency-free logger tests pass 5/5, startup lifecycle source-contract tests pass 4/4, and the navigation/group suite passes 26/26. The broader `npm run test:ci` reached 17 dependency-free groups (236/236 passing) before it stopped because backend Jest dependencies are not installed. The official theme, organization profile, financial static and RBAC source gates pass. These source-level results do not replace browser rendering or live infrastructure evidence. The local Node/npm runtime remains below the declared Node >=24.15/npm >=11 baseline and dependencies, live MongoDB/Redis, and browser tooling are not available in this environment, so live startup, Pino transport integration, visual screenshots and browser E2E remain blocked. The source archive has no `.git` metadata; no commit, push or deployment is claimed. **Release remains NOT READY; `productionApproved=false`.** Detailed file discovery and validation are in [`docs/evidence/2026-11-17-header-startup-logging-remediation/`](docs/evidence/2026-11-17-header-startup-logging-remediation/).


> **17 November 2026 — Members, Loans and Savings read-surface remediation:** This archive-local change fixes the reported member-detail navigation defect at its confirmed frontend cause: the protected React Router had no canonical `/members/:memberId` route, so a valid deep link fell through to the global not-found page. The Members directory now reads the canonical `Member` domain model through tenant-scoped `/api/v1/members` list/detail APIs instead of treating the legacy platform-admin user listing as the member registry. Canonical read-only tenant APIs and detail routes now exist for loans and savings accounts/transactions; module reads require explicit `MEMBER_VIEW`, `LOAN_VIEW` and `SAVINGS_VIEW` permissions. Loan list search, status filtering and pagination are server-side. Member, loan and savings detail views distinguish invalid identifiers, authorization failures, missing records and service errors. Financial views are read-only: account aggregate snapshots are explicitly not ledger authority, loan balances are not inferred to prove disbursement, and no contribution, withdrawal, approval, repayment or mutation endpoint was fabricated. Monetary display uses exact-integer handling and refuses unsafe numeric coercion. The active brand remains **TITech Community Capital**, **TITECH CAPITAL - SMC LTD**, **Community Finance. Stronger Together.** and the existing nine-colour light/dark theme. Source-level remediation contract tests pass 10/10; backend syntax, 2,561-file repository syntax, official theme, organization profile, financial static, RBAC and localization structure gates pass. The local runtime is Node 22.16.0/npm 10.9.2 against required Node >=24.15.0/npm >=11, dependencies and MongoDB/Redis services are absent, so install/build/startup, database-backed integration, browser E2E, provider, ledger replay, backup restoration, external regulatory/partner and pilot evidence remain blocked. The supplied ZIP has no `.git` metadata; no GitHub comparison, commit, push or deployment is claimed. **Release remains NOT READY; `productionApproved=false`.** See [`docs/architecture/MEMBERS_LOANS_SAVINGS_READ_APIS.md`](docs/architecture/MEMBERS_LOANS_SAVINGS_READ_APIS.md) and [`docs/evidence/enterprise-production-remediation/EXECUTION_REPORT.md`](docs/evidence/enterprise-production-remediation/EXECUTION_REPORT.md).


> **16 November 2026 group email row-identity hardening:** The active `CreateGroupV2` member list now uses immutable per-row IDs for React keys, input IDs/names, email/role updates and row removal; CSV import and member normalization maintain aligned row identities. A React Testing Library regression test now covers full email typing, focus retention and preservation of the same input node when a preceding row is removed. The dependency-free group-management contract suite passes 7/7 and the broader public/navigation/group suite passes 20/20; the browser-DOM interaction test has been added but not executed because dependencies are absent and the available Node 22.16/npm 10.9.2 is below the declared Node 24.15/npm 11 baseline. Reinspection also corrected an earlier diagnosis: this supplied ZIP had a positional `member-${index}` key, not a key derived from the typed email, so that earlier root-cause claim was not supported by the source. The original public-discovery/dashboard-theme update and its evidence remain recorded below.

> **16 November 2026 public-discovery, dashboard-theme and group-email-input update:** The active product remains **TITech Community Capital** and the organization remains **TITECH CAPITAL - SMC LTD**. The official tagline is **Community Finance. Stronger Together.** The public homepage now derives its discoverable service catalogue from the existing navigation registry and exposes public product information, protected sign-in entry paths, inclusive onboarding for refugee and host-community programmes, and partner-governed insurer workflows. The shared application footer uses the official brand tagline and existing nine-colour theme tokens. The active group-creation email input remains controlled. The supplied source used a positional row key that was stable during ordinary typing, so the prior claim of an email-derived changing key was unsupported; the incremental immutable-row-ID hardening and unexecuted browser interaction test are documented in the top update. The group workflow now clearly explains that its current invitation API records pending in-app membership invitations only for active users in the same tenant; it does not send external email or create user accounts. The core public/navigation/group suite passes **20/20**, and the extended combined source-contract suite (including backend group-membership and error-privacy contracts) passes **26/26**. Selected EduFinance, UbuntuFloat, inclusive-onboarding/insurance, retirement, education, USSD and donations tests pass **98/98**. Official theme, organization-profile, financial-static, RBAC, USSD and 11 control-plane contract gates pass; the 2,550-file syntax gate passes. **Release remains BLOCKED** with eight P0/P1 gates, and `productionApproved=false`. The local Node 22.16/npm 10.9 runtime is below the declared Node >=24.15/npm >=11 requirement; dependencies, live MongoDB/Redis/provider services and browser E2E execution were not available. The archive has no `.git` metadata, so no GitHub comparison, commit, push or deployment is claimed. ERN **80049233029029** and postal address **P.O. Box 601200, Clock Tower, Uganda** remain user-supplied certificate/administrative records, not independently authenticated legal or licensing evidence. See [`docs/evidence/2026-11-16-enterprise-update/EXECUTION_REPORT.md`](docs/evidence/2026-11-16-enterprise-update/EXECUTION_REPORT.md), [`FILE_CHANGE_DISCOVERY.md`](docs/evidence/2026-11-16-enterprise-update/FILE_CHANGE_DISCOVERY.md) and [`VALIDATION_RESULTS.md`](docs/evidence/2026-11-16-enterprise-update/VALIDATION_RESULTS.md).

> **15 November 2026 institutional onboarding, group reliability and brand update:** This archive-local engineering pass aligns the active application brand contract to the official tagline **Community Finance. Stronger Together.**, retains **TITech Community Capital** and **TITECH CAPITAL - SMC LTD** (ERN **80049233029029**; postal correspondence **P.O. Box 601200, Clock Tower, Uganda**), and expands the existing group-type contract from the canonical Group model. It removes an unmounted group-contribution endpoint from the Group Details experience, keeps contribution initiation disabled until an authorized group-scoped payment-intent/verification workflow is mounted, and makes the group balance endpoint fail closed with HTTP 503 until a canonical group-to-ledger-account mapping is established, rather than returning a synthetic zero or claiming an authoritative balance. A dashboard theme layer maps dashboard tokens to the existing official nine-colour light/dark semantic theme. The supplied archive contains no Git metadata; no remote push, merge or deployment was performed. Local runtime is Node 22.16.0/npm 10.9.2 (below required Node >=24.15.0/npm >=11), dependencies and external MongoDB/Redis/provider services are absent, so full build, database-backed integration, browser E2E, live provider, security and operational proof remain blocked. Company certificate and ERN remain supplied documentary evidence not independently verified; **`productionApproved=false`**. See `docs/evidence/sacco-vsla-onboarding/` for discovery, changed-file and release evidence.

> **14 November 2026 archive-local engineering update:** The supplied incorporation certificate identifies **TITECH CAPITAL - SMC LTD** (Single Member Company), ERN **80049233029029**, incorporated on **13 November 2026**. The certificate is now recorded in active organization metadata as user-provided evidence; its authenticity/current registry status has not been independently verified. The postal correspondence address **P.O. Box 601200, Clock Tower, Uganda** remains an owner-supplied administrative record, not a verified registered office. Product identity remains **TITech Community Capital**. This update adds a same-origin Vercel API bridge with fail-closed server-only backend-origin configuration and Accept-aware `/groups` rewrites, strengthens group moderation to require action-specific permissions and valid member IDs, corrects the group integration journey actor and expands its expected approval/rejection coverage, and improves ambiguous network-timeout messaging. The nine official theme colors, circular logo and light/dark system are preserved. Focused source-level suites pass 28/28 (including 10 existing USSD tests); additional deployment, identity, theme and USSD gates are recorded in `docs/evidence/2026-11-14-enterprise-remediation/`. The supplied source archive has no `.git` metadata; no remote push or deployment is claimed. The available Node 22.16.0/npm 10.9.2 runtime is below the required Node >=24.15.0/npm >=11.0.0, dependencies and MongoDB/Redis services are unavailable, and database/browser/live-provider verification remains blocked or not run. **`productionApproved=false`; release NOT READY.** See the current execution evidence, identity note and [Vercel connectivity runbook](docs/deployment/VERCEL_FRONTEND_BACKEND_CONNECTIVITY.md).

> **13 November 2026 archive-local delivery:** The current configured organization is **TITECH CAPITAL - SMC LTD**; owner-supplied ERN **80049233029029** and postal correspondence **P.O. Box 601200, Clock Tower, Uganda** are recorded with documentary verification still pending. Product identity remains **TITech Community Capital**. The existing nine-color palette, circular logo, light/dark theme system and React/Vite + Express/MongoDB/Redis authentication, tenancy, RBAC, JWT/HttpOnly refresh, audit, payment, ledger and reconciliation architecture are preserved. Refugee and host-community participation remains partner-mediated; insurer workflows remain subject to authorised-insurer and distribution controls. This archive has no `.git` metadata, GitHub DNS was unavailable, and no GitHub push or Vercel deployment is claimed. Observed runtime Node 22.16.0/npm 10.9.2 is below the repository requirement Node >=24.15.0/npm >=11.0.0; no dependency installation or successful dependency-backed build was completed (the frontend build stopped because Vite is not installed); live database/provider/browser verification was not performed. **`productionApproved=false`; release NOT READY.** See `docs/evidence/2026-11-13-delivery-reconciliation/` and `docs/organization/TITECH_CAPITAL_SMC_LTD_IDENTITY.md`.


> **Current execution update — 10 November 2026:** At the time of that dated snapshot, the configured organization identity was **TITech Capital SMC LTD**; that identity was superseded by the owner-supplied 13 November 2026 registration email recorded above; the product remains **TITech Community Capital**. This current identity supersedes older organization labels in dated historical snapshots below; those snapshots are preserved as historical evidence. This archive-local remediation includes tenant-scoped payroll report/audit permissions, transactional insurer workflow audit writes, consistent public/dashboard service navigation, creator-only group creation, tenant-scoped membership-request moderation, a mounted UbuntuFloat capabilities endpoint, consistent role aliases and concurrency-safe group join conflict handling. The official nine-colour palette, circular logo, and existing light/dark theme tokens are retained. The focused navigation/group/UbuntuFloat contract suite passes 19/19 tests. The supported Node/npm environment and database-backed integration services are unavailable here, so full builds and browser/database journeys are not certified. **Production approval remains NO (`productionApproved=false`).** See [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md), [`docs/evidence/enterprise-readiness/EXECUTION-2026-11-10.md`](docs/evidence/enterprise-readiness/EXECUTION-2026-11-10.md), and the [navigation and group-management remediation report](docs/evidence/enterprise-readiness/NAVIGATION-GROUPS-REMEDIATION-2026-11-10.md).

> **10 November 2026 Faith & Community Giving update:** This archive-local change adds a feature-gated campaign-governance foundation inside the existing TITech Community Capital application. It includes public campaign discovery, tenant-scoped campaign drafting and review, pledge commitments, expense approval records and budget reservations, with server-side permissions, same-session audit writes, and verified-partner gating for refugee/host-community campaigns. It does **not** yet implement collection, MTN/Airtel/bank payment, settlement, financial transaction posting, ledger entries, receipts, refunds, disbursement or reconciliation. The feature flag remains `TITECH_FAITH_GIVING_ENABLED=false`; UGX is the only configured currency. The 16 policy tests, 22-contract gate, 12-file backend syntax check, 2,530-file syntax gate, theme/identity/RBAC/financial static gates and selected navigation/regression tests passed. The supported Node/npm runtime and live database/provider verification remain blocked. Current organization identity is **TITech Capital SMC LTD**; product identity remains **TITech Community Capital**; `productionApproved=false`. See the [Faith & Community Giving implementation/evidence report](docs/evidence/enterprise-readiness/FAITH-COMMUNITY-GIVING-IMPLEMENTATION-2026-11-10.md), [step-by-step file discovery](docs/evidence/enterprise-readiness/FAITH-COMMUNITY-GIVING-CHANGE-DISCOVERY-2026-11-10.md) and [module guide](docs/faith-community-giving/README.md).

# TITech Community Capital



# TITech Community Capital

> **7 November 2026 USSD and identity remediation:** The user-provided archive now consistently configures **TITech Capital LTD** as the organization and **TITech Community Capital** as the product. The nine-color official palette, circular logo master and light/dark theme system remain unchanged. A provider-neutral ESM USSD callback contract, canonical route registration, provider adapter registry, English capability-filtered menu renderer, menu-navigation/session-state contracts and 10 native unit tests have been added. USSD, provider allowlist and transaction features remain disabled by default; no aggregator, MTN, Airtel, shortcode, network, settlement or production approval is claimed. The prior CommonJS-style USSD controller/routes remain unmounted pending controlled migration and verified domain-service wiring. The local execution runtime is below the repository requirement (Node 22.16.0/npm 10.9.2 versus Node >=24.15.0/npm >=11), dependencies are not installed, and 8 P0/P1 release gates remain open. **Release status: NOT READY; `productionApproved=false`.** See the [USSD multi-telco implementation](docs/architecture/ussd-multi-telco-implementation.md), [USSD API contract](docs/api/ussd-api-contract.md), [USSD security boundary](docs/security/ussd-callback-security.md), and [production-readiness scorecard](docs/evidence/production-readiness.md).

> **7 November 2026 archive-local implementation update (historical identity snapshot):** This dated snapshot recorded the then-current organization label **TITech Capital LTD** and then-current slogan **BUILD LESS. PROVE MORE.** Those values have since been superseded by the current brand contract: product **TITech Community Capital**, registered entity **TITECH CAPITAL - SMC LTD**, and active tagline **Community Finance. Stronger Together.** See `frontend/src/branding/brand.js` for the active application identity. It adds a guarded EduFinance school-fees application-intake slice, integrates it into the canonical authenticated/tenant-scoped backend route registry and frontend navigation, and keeps lender decisions, loan booking, live payments, repayments and production approval disabled. Existing education-support campaigns, refugee/host-community partner onboarding and inclusive-insurance institution workflows are preserved as distinct capabilities. The official nine-color theme is retained and the official theme audit passes with no hard-coded official palette literals in non-brand CSS. The new EduFinance unit and route-contract tests pass (15/15). Organization identity remains **PENDING EXTERNAL DOCUMENTARY VERIFICATION**; this source configuration is not proof of incorporation or licensing. This archive has no `.git` metadata and no GitHub update is claimed. The available runtime is Node 22.16.0/npm 10.9.2, below the declared Node >=24.15.0/npm >=11 target; dependency-backed builds, MongoDB/Redis integration, full suite, browser E2E, live MTN/provider settlement, independent security tests, restore drills, legal review and partner authorization remain unverified. **Release status: NOT READY; `productionApproved=false`.** See [`docs/edufinance/EDUFINANCE_IMPLEMENTATION_AND_GATES_2026-11-07.md`](docs/edufinance/EDUFINANCE_IMPLEMENTATION_AND_GATES_2026-11-07.md), [`docs/evidence/TITech_Implementation_Change_Discovery_2026-11-07.md`](docs/evidence/TITech_Implementation_Change_Discovery_2026-11-07.md) and [`docs/evidence/FINAL-IMPLEMENTATION-REPORT-2026-11-07.md`](docs/evidence/FINAL-IMPLEMENTATION-REPORT-2026-11-07.md). This is archive-local work, not a remote Git push or production deployment.

> **31 October 2026 archive-local implementation update:** The latest Library source archive has been updated with an auditable organization profile for **TITech Capital LTD**, the supplied postal correspondence details (**P.O. BOX 601200**, **Clock Tower, Uganda**), and an explicit distinction from the portal association string **TITECH CAPITAL - SMC LTD**. The official nine-color TITech palette is preserved; the theme audit and organization profile gate pass. The backend registration handler now consumes an institutional invitation and creates the user within a single MongoDB transaction, failing closed when transaction support is unavailable; tests were added for the single-use invitation race and unverified-login policy. Community/integrated/executive dashboard metrics now distinguish missing values from real numeric zero, and empty fraud data no longer displays a fictitious 100% clean result. The unused-looking legacy `backend/app.cjs` and `backend/PRODUCTION_IMPLEMENTATION_v2.js` files were moved out of the active runtime root into `.titech-remediation/archive/2026-10-31-legacy-root-recovery/` after a source/reference search; they were preserved, not deleted. **Current release decision remains `NOT READY`; `productionApproved=false`.** This archive has no `.git` metadata, and this is not a claim of a GitHub push. The available execution environment is below the declared Node/npm runtime baseline, so full dependency-backed builds, the full test suite, replica-set integration and browser E2E are still unproven. See [`docs/evidence/TITECH_IMPLEMENTATION_REPORT_2026-10-31.md`](docs/evidence/TITECH_IMPLEMENTATION_REPORT_2026-10-31.md) and [`docs/evidence/TITech_Capital_LTD_Change_Discovery_2026-10-31.md`](docs/evidence/TITech_Capital_LTD_Change_Discovery_2026-10-31.md).

<p align="center">
  <img src="branding/generated/titech-community-capital-full.png" alt="TITech Community Capital official circular logo" width="180" />
</p>

<p align="center"><strong>Official brand asset standardized in this repository on 2026-09-28.</strong></p>

See [`docs/brand/OFFICIAL_BRAND_STANDARD_2026-09-28.md`](docs/brand/OFFICIAL_BRAND_STANDARD_2026-09-28.md) for usage rules and [`BRANDING_CHANGESET_2026-09-28.md`](BRANDING_CHANGESET_2026-09-28.md) for the implementation map.

> **Community Financial Infrastructure Layer for Africa's community economy.**

> **18 October 2026 inclusive-onboarding update:** Organization legal name is **TITech Capital LTD**; the product name remains **TITech Community Capital**. The repository-local change adds an alternative-credential KYC path for approved refugee/asylum-seeker documents, private encrypted evidence handling, refugee-serving partner registration, insurance institution/licence workflows, insurer-owned product/enrolment/premium-obligation/claim references, multilingual UI resources, tests and operational/security documentation. All new capability flags are **OFF by default**. The new refugee/insurance scope is **not certified PILOT READY or production approved**: dependency-backed build, database/Redis integration, live malware-scanner health/signature verification, verified external providers, legal/regulatory and partner approvals, full offline assisted workflow and human language/RTL review remain outstanding. This update supersedes any earlier readiness statement for these new capabilities only; it does not certify a production deployment or claim that GitHub was modified. See [`docs/REFUGEE_INCLUSIVE_INSURANCE_IMPLEMENTATION.md`](docs/REFUGEE_INCLUSIVE_INSURANCE_IMPLEMENTATION.md), [`docs/REFUGEE_INCLUSIVE_INSURANCE_SECURITY_AND_PRIVACY.md`](docs/REFUGEE_INCLUSIVE_INSURANCE_SECURITY_AND_PRIVACY.md), [`docs/REFUGEE_INCLUSIVE_INSURANCE_RUNBOOK.md`](docs/REFUGEE_INCLUSIVE_INSURANCE_RUNBOOK.md) and [`docs/REFUGEE_INCLUSIVE_INSURANCE_CHANGE_DISCOVERY_2026-10-18.md`](docs/REFUGEE_INCLUSIVE_INSURANCE_CHANGE_DISCOVERY_2026-10-18.md).

> **CURRENT RELEASE STATUS — 30 October 2026: NOT READY; `productionApproved=false`.** The 30 October archive-local handoff and end-to-end enterprise implementation/remediation master prompt are now authoritative for this supplied snapshot. Selected dependency-free tests and static/contract gates pass, but the supported runtime, clean dependency installs, full builds/suites, reproducible bootstrap start/stop, live MongoDB/Redis financial replay, MTN provider settlement, runtime tenant E2E, independent security/recovery, legal/partner authority and paid institutional-pilot evidence remain open. The reported `APPLICATION_LOCKED` startup incident is not claimed fixed; the canonical application identity guard remains intact pending a supported-runtime root-cause reproduction. See [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md), [`TITECH_END_TO_END_ENTERPRISE_PRODUCTION_MASTER_PROMPT_2026-10-30.md`](TITECH_END_TO_END_ENTERPRISE_PRODUCTION_MASTER_PROMPT_2026-10-30.md), [`docs/evidence/implementation-handoff-2026-10-30.md`](docs/evidence/implementation-handoff-2026-10-30.md) and [`TITECH_REMEDIATION_CHANGESET_2026-10-30.md`](TITECH_REMEDIATION_CHANGESET_2026-10-30.md). This is an archive-local update, not a claim of a GitHub push or production deployment.

> **30 October 2026 authentication/session/dashboard implementation addendum:** The archive-local remediation now covers token security/session-version enforcement, transaction-bound refresh rotation, honest logout and logout-all semantics, registration password-minimum alignment, `/logout` and `/admin` routing, safer deep-link restoration, and truthful missing-data/readiness states in the existing community dashboard. This does not establish database concurrency, full browser/auth E2E, versioned legal acceptance persistence, live provider settlement, tenant E2E, or production readiness. Details: [`docs/auth-dashboard/AUTH_DASHBOARD_BASELINE.md`](docs/auth-dashboard/AUTH_DASHBOARD_BASELINE.md), [`docs/evidence/implementation-handoff-2026-10-30-auth-dashboard.md`](docs/evidence/implementation-handoff-2026-10-30-auth-dashboard.md), and the supplemental prompt [`docs/master-prompts/TITECH_AUTHENTICATION_SESSION_SECURITY_DASHBOARD_MASTER_PROMPT_2026-10-30.md`](docs/master-prompts/TITECH_AUTHENTICATION_SESSION_SECURITY_DASHBOARD_MASTER_PROMPT_2026-10-30.md). `productionApproved=false`; no GitHub push is claimed.

> **Historical 24 October 2026 archive update:** The current archive-local update restores the missing backend and frontend production environment templates, fixes nested Git ignore rules so the safe templates can be included in a repository change, and corrects active runtime/deployment company metadata to `TITech Capital LTD` while preserving `TITech Community Capital` as the product. Templates use placeholder-only managed-service endpoints, hardened audit/cookie settings and fail-closed capability flags; they are not deployable credentials or proof of a live environment. The hosting gate now passes. The official TITech nine-color palette and circular mark remain canonical and the official theme audit passes. Refugee/host-community onboarding and insurer workflows remain gated by tenant/action authorization, partner/consent/evidence conditions; infrastructure does not establish regulatory permission. Current selected native tests pass, but the target Node/npm runtime, dependency-backed builds, full Jest/Vitest suites, browser E2E, live MongoDB/Redis concurrency, provider sandbox/settlement, independent security testing, recovery drills, qualified Uganda legal/privacy review, partner approvals and pilot/commercial evidence remain open. Read [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md), [`docs/evidence/implementation-handoff-2026-10-24.md`](docs/evidence/implementation-handoff-2026-10-24.md), and [24 October file-by-file change discovery](TITech_Capital_LTD_Implementation_Change_Discovery_2026-10-24.md). This is an archive-local update; it does not claim a GitHub push, provider approval, regulatory authorization or production deployment.

> **UbuntuFloat boundary:** The source slice is inside TITech Community Capital and reuses the canonical authenticated versioned router, tenant isolation, action RBAC and audit service. It records agent reviews and manual provider-specific position attestations only. It does not initiate transfers, originate/disburse advances, deduct savings, or change ledger balances. Live financial capabilities remain disabled unless independently approved and evidenced.

> **Historical 2026-10-03 implementation record (superseded for current release status):** That dated snapshot recorded earlier source/static checks and used the label “PILOT READY — PRODUCTION GAPS REMAIN.” The 23 October 2026 archive-local evidence supersedes that label for the current release decision: **NOT READY; PRODUCTION_APPROVED: NO**. Historical artifacts are retained for traceability, not as present-day proof. Read [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md) and [`docs/evidence/implementation-handoff-2026-10-23.md`](docs/evidence/implementation-handoff-2026-10-23.md).

TITech Community Capital connects savings groups, VSLAs/ROSCAs, SACCOs, cooperatives and community enterprises with trusted records, payment rails, reconciliation, risk intelligence, credit infrastructure and—subject to authorization and partner agreements—formal financial capital.

> **17 October 2026 implementation snapshot:** The uploaded source archive has been updated with production environment-example files, official `TITech Capital LTD` organization metadata, preserved TITech nine-color branding, an English-default multilingual foundation (`en`, `sw`, `fr`, `ar`), an Arabic RTL selector, resource validation and evidence logs. This is an archive-local update, not a claim that GitHub `main` was pushed or a production deployment was completed. Swahili, French and Arabic remain draft translations pending human review; full route translation coverage, authenticated profile sync, dependency-backed builds and operational/financial external gates remain open. Production approval remains **NO**. See [`docs/evidence/FINAL-IMPLEMENTATION-REPORT-2026-10-17.md`](docs/evidence/FINAL-IMPLEMENTATION-REPORT-2026-10-17.md) and [`docs/evidence/2026-10-17-implementation-change-discovery.md`](docs/evidence/2026-10-17-implementation-change-discovery.md).

TITech is intentionally **not** positioned as a consumer wallet, generic SACCO ERP, payment provider, or balance-sheet lender. Account and wallet representations may exist as internal financial primitives; the architectural center is the provider-neutral financial infrastructure layer.

The core engineering path is:

```text
Community activity
      ↓
Tenant + identity + consent
      ↓
Financial operation
      ↓
Transaction + double-entry ledger
      ↓
Reconciliation + settlement
      ↓
Risk / intelligence
      ↓
Partner capital infrastructure
```

## 🎨 Vision-Board Product & Brand Contract

The supplied TITech vision board is now represented as an implementation contract across the repository. The platform tagline is **“Community Finance. Stronger Together.”** and the canonical mission is: **“To empower communities through innovative financial solutions, technology, and education, creating sustainable wealth and shared prosperity across Africa.”**

The vision-board color system is centralized in `frontend/src/branding/brand.js`, `frontend/src/branding/brand.css`, `frontend/src/index.css`, and `backend/shared/branding/brandConfig.cjs`. The machine-readable reference is `branding/vision/VISION_BOARD_CONTRACT.json`, with the supplied artwork retained at `branding/vision/TITech_Vision_Board_Igune_Justine_Robert.png`.

The product intent remains infrastructure-first: TITech connects savings groups, SACCOs, VSLAs/ROSCAs, cooperatives, community enterprises and financial institutions through trusted records, payments, reconciliation, risk intelligence and pathways to institutional capital. The vision-board layer is additive and does not replace the financial, tenancy, authentication, payment, ledger, reconciliation or offline architecture.

## 🚀 Project Status

**Status:** Active Development / Production Hardening — release NOT READY
**Version:** 2.1
**Organization:** TITECH CAPITAL - SMC LTD.
**Product:** TITech Community Capital
**Tagline:** Community Finance. Stronger Together.
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.
**Last Updated:** 9 December 2026

### Official company details

- **Registered entity:** TITECH CAPITAL - SMC LTD.
- **Entity Registration Number (ERN):** 80049233029029
- **Postal correspondence:** P.O. Box 601200, Uganda
- **Email:** [titechcapital@gmail.com](mailto:titechcapital@gmail.com)
- **Telephone:** +256782397907
- **WhatsApp:** +256772123546

The repository records the registration certificate as user-provided evidence; it does not independently authenticate the certificate or confirm current registry standing. The postal box is a correspondence address and is not represented as the registered office.

TITech has evolved beyond a basic community savings application toward a broader financial infrastructure platform incorporating:

**Community Finance + Financial Events + Ledger + Reconciliation + Payments + Consent + KYC/AML + Risk + Observability + Capital Connectivity**

Individual capabilities can have different implementation, testing, operational, security, and regulatory maturity. Repository implementation and verification artifacts remain the source of truth for actual production readiness.


### 23 November 2026 — profile-avatar and dashboard identity remediation

The active authenticated navigation and Settings surfaces now display the authenticated profile avatar when a valid profile image URL is available, and consistently fall back to initials. The shared avatar component validates HTTP(S) URLs and does not change auth/session storage or backend authorization. Executive, risk, system-health and enterprise-admin dashboard headers use the canonical organization/product/tagline identity lockup. Dashboard styling continues to use the preserved official nine-colour semantic light/dark theme. The archive-local implementation and verification remain **BLOCKED for full release validation**: this environment is below the declared Node/npm versions, dependency-backed Jest/Vitest/builds and MongoDB/Redis/browser E2E infrastructure are unavailable, and zero-byte test suites and module/import debt remain. No production/provider/regulatory approval is inferred; `productionApproved=false`. See [`docs/evidence/2026-11-23-enterprise-e2e-remediation/`](docs/evidence/2026-11-23-enterprise-e2e-remediation/) and [`TITECH_PLATFORM_TRUTH.md`](TITECH_PLATFORM_TRUTH.md).

### Multilingual status (17 October 2026)

The frontend has an initial English-default locale foundation with selectable Kiswahili, French and Arabic, an RTL document-direction switch for Arabic, locale-formatting helpers, and automated resource-key validation. The current catalog includes only the `common`, `auth`, and `financial` namespaces; computed 100% resource parity is limited to those catalog keys and does not represent whole-route coverage. Swahili, French and Arabic remain draft translations awaiting human review, so the production locale gate intentionally remains blocked. Authenticated server-side preference synchronization and comprehensive route, notification, report, offline, accessibility and visual RTL verification are still outstanding. See `docs/i18n/TITECH_MULTILINGUAL_ARCHITECTURE.md` and the dated implementation report under `docs/evidence/`.

---

## 🌍 Vision

TITech's long-term objective is to become a foundational **community-finance infrastructure platform for Africa and emerging markets**.

The platform is being engineered around a simple proposition:

> **If community financial activity can be digitized, reconciled, understood, trusted and connected to capital, previously underserved communities can become more visible participants in the formal financial economy.**

TITech therefore goes beyond a conventional savings application.

The broader platform direction is:

```text
Community Finance
       │
       ▼
Payments
       │
       ▼
Ledger & Reconciliation
       │
       ▼
Risk & Fraud Intelligence
       │
       ▼
KYC / AML
       │
       ▼
Credit Infrastructure
       │
       ▼
Institutional Capital
```

---

## 🎯 What TITech Does

### Community Finance

* Group and institution management
* Member management
* Savings and contribution management
* Member financial accounts and governed balances
* Financial transactions
* Recurring contributions
* Loan origination and repayment workflows
* Financial reporting
* Notifications and communication
* Multi-tenant architecture
* Mobile-responsive experiences
* Offline-aware workflows

### Financial Infrastructure

* Transaction orchestration
* Idempotent financial operations
* Atomic database transactions
* Ledger mutation controls
* Balance integrity controls
* Reconciliation workflows
* Settlement-oriented architecture
* Financial auditability
* Transaction observability
* Operational health monitoring
* Repository/service separation

### Risk & Compliance Infrastructure

* KYC workflows
* AML-oriented controls
* RBAC and permission management
* Fraud-risk foundations
* Risk intelligence
* Audit logging
* Security controls
* Regulatory reporting foundations
* Enterprise observability

### Enterprise Employer Payroll

TITech now includes an employer payroll orchestration boundary under `backend/modules/payroll` and `frontend/src/features/payroll`. The payroll layer is designed to sit on top of the existing tenant, authentication, provider, financial-core, reconciliation and audit architecture rather than replace it.

Core API surface:

```text
POST /api/v1/payroll/uploadPayroll
POST /api/v1/payroll/processBatch
POST /api/v1/payroll/reconcile
GET  /api/v1/payroll/report
POST /api/v1/payroll/retryFailed
POST /api/v1/payroll/webhookSubscriptions
GET  /api/v1/payroll/webhookSubscriptions
DELETE /api/v1/payroll/webhookSubscriptions/:subscriptionId
POST /api/v1/payroll/testWebhook
GET  /api/v1/payroll/testWebhook/auditLogs
POST /webhooks
```

Payroll controls include tenant-scoped RBAC (`ADMIN`, `AUDITOR`, `EMPLOYER_USER`), bounded CSV ingestion, idempotency, provider status tracking, explicit `UNKNOWN` state handling, separate `financialPostingStatus`, signed employer callbacks, replay protection, secure webhook-secret storage, callback SSRF protections, audit evidence and a simulator. See [`docs/payroll/IMPLEMENTATION.md`](docs/payroll/IMPLEMENTATION.md) and [`docs/payroll/OPENAPI.yaml`](docs/payroll/OPENAPI.yaml).

> **Verification boundary:** the repository contains the implementation and static verification work, but live provider certification, configured MongoDB/Redis, secrets, real E2E execution, production infrastructure and regulatory approval remain required evidence gates.

### Payments

The architecture is designed to support integrations with payment and mobile-money providers, including African mobile-money ecosystems.

Potential providers include:

* MTN Mobile Money
* Airtel Money
* M-Pesa
* Other regional payment providers

> **Important:** Production payment availability depends on provider agreements, supported products, country-specific infrastructure, licensing, compliance requirements, and regulatory authorization.

---

## 🏗️ Platform Architecture

```text
┌───────────────────────────────────────────────────────────────┐
│                    TITech Community Capital                  │
│                                                               │
│       African Community Finance Infrastructure               │
└───────────────────────────────────────────────────────────────┘
                              │
             ┌────────────────┼────────────────┐
             │                │                │
             ▼                ▼                ▼
      Community Layer   Financial Layer   Intelligence Layer
             │                │                │
             │                │                ├── Risk
             │                │                ├── Fraud
             │                │                ├── Analytics
             │                │                └── AI / ML
             │                │
             │                ├── Wallets
             │                ├── Transactions
             │                ├── Ledger
             │                ├── Loans
             │                ├── Contributions
             │                ├── Reconciliation
             │                └── Settlement
             │
             ├── SACCOs
             ├── VSLAs
             ├── Savings Groups
             ├── Cooperatives
             └── Community Enterprises
                              │
                              ▼
                    Payments & External Systems
                              │
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
       Mobile Money      Banking APIs     Institutional
        Providers        & Payments      Capital Providers
                              │
                              ▼
                    Compliance & Governance
                              │
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
            KYC              AML              Audit
                              │
                              ▼
                     Regulatory Reporting
```

---

# 🧩 System Components

```text
TITech Community Capital
│
├── Frontend
│   ├── React
│   ├── Vite
│   ├── React Router
│   ├── Enterprise UI Components
│   ├── Financial Dashboards
│   ├── Offline-aware UX
│   └── Role / Permission-aware Views
│
├── Backend
│   ├── Node.js
│   ├── Express
│   ├── Mongoose
│   ├── REST APIs
│   ├── Authentication
│   ├── Authorization
│   ├── Financial Services
│   ├── Repositories
│   ├── Validation
│   ├── Idempotency
│   └── Error Handling
│
├── Financial Core
│   ├── Wallets
│   ├── Transactions
│   ├── Ledger
│   ├── Balances
│   ├── Contributions
│   ├── Loans
│   ├── Reconciliation
│   ├── Settlement
│   └── Financial Operations
│
├── Risk & Compliance
│   ├── KYC
│   ├── AML
│   ├── Fraud Controls
│   ├── Risk Intelligence
│   ├── Audit Logs
│   └── Regulatory Reporting
│
├── Integration Layer
│   ├── Mobile Money
│   ├── Payment Providers
│   ├── Email
│   ├── Notifications
│   └── External APIs
│
└── Infrastructure
    ├── MongoDB
    ├── Redis
    ├── Docker
    ├── GitHub Actions
    ├── Observability
    ├── Health Checks
    └── Cloud Deployment
```

---

# ⚙️ Financial Integrity Architecture

Financial systems require stronger guarantees than ordinary CRUD applications.

TITech treats financial mutations as controlled operations.

A typical operation follows this conceptual boundary:

```text
Request
   │
   ▼
Authentication
   │
   ▼
Authorization
   │
   ▼
Validation
   │
   ▼
Idempotency Check
   │
   ▼
Financial Operation
   │
   ├── Transaction
   ├── Ledger Mutation
   ├── Balance Mutation
   └── Audit Event
   │
   ▼
Atomic Commit
   │
   ▼
Observability / Metrics
   │
   ▼
Response
```

### Financial Integrity Principles

TITech emphasizes:

* **Atomicity**
* **Idempotency**
* **Consistency**
* **Auditability**
* **Traceability**
* **Explicit financial boundaries**
* **Conditional balance mutations**
* **MongoDB session-aware transactions**
* **Repository/service separation**
* **Deterministic financial operations**

A wallet debit, for example, must not successfully mutate the ledger while leaving the balance unchanged.

Where supported by the database deployment, related financial mutations are intended to execute within a controlled transaction boundary.

External side effects such as mobile-money requests, notifications, email delivery, and provider APIs should be handled through appropriate orchestration, queue, outbox, callback, and reconciliation patterns rather than being treated as ordinary database mutations.

---

# 🔐 Security Architecture

Security is treated as a platform capability rather than an afterthought.

Current security architecture includes:

* JWT authentication
* Refresh-token architecture
* Password hashing
* Role-Based Access Control
* Permission-aware endpoints
* Input validation
* Request validation
* Environment-based secrets
* Security headers
* Audit logging
* Error-handling boundaries
* Dependency/security scanning
* Idempotency controls for sensitive operations
* Financial transaction integrity controls

Sensitive configuration must be supplied through environment variables or secure deployment configuration.

> **Never commit credentials, private keys, API secrets, provider secrets, or production database credentials to Git.**

See:

* [`SECURITY.md`](SECURITY.md)
* [`docs/PRODUCTION_VERIFICATION_CHECKLIST.md`](docs/PRODUCTION_VERIFICATION_CHECKLIST.md)

---

# 👥 Multi-Tenant Architecture

TITech is designed around **multi-tenant financial infrastructure**.

The target architecture allows multiple institutions to operate on a common platform while maintaining logical data boundaries.

```text
TITech Platform
│
├── Tenant A
│   ├── Users
│   ├── Groups
│   ├── Members
│   ├── Transactions
│   └── Financial Records
│
├── Tenant B
│   ├── Users
│   ├── Groups
│   ├── Members
│   ├── Transactions
│   └── Financial Records
│
└── Tenant C
    ├── Users
    ├── Groups
    ├── Members
    ├── Transactions
    └── Financial Records
```

Tenant isolation, authorization, data-access controls, and cross-tenant query prevention must be continuously validated as the platform evolves.

---

# 📱 Offline-First Direction

Community finance infrastructure in Africa must account for inconsistent connectivity.

TITech therefore incorporates an **offline-aware architecture** designed to support resilient user experiences where connectivity cannot be assumed.

The broader direction includes:

* Offline state awareness
* Local operation queues
* Synchronization
* Retry handling
* Conflict detection
* Idempotent replay
* Network-aware UX
* Reliable financial synchronization

> **Financial operations must never be treated as server-confirmed merely because an operation was queued locally. Server-side confirmation remains authoritative.**

---

# 🧪 Testing & Quality Engineering

TITech uses automated testing as part of the engineering lifecycle.

Testing areas include:

* Unit tests
* Integration tests
* Authentication tests
* Contribution tests
* Group-management tests
* Loan tests
* Financial-service tests
* API tests
* Migration tests
* Idempotency tests
* Offline synchronization tests
* Provider callback tests
* Infrastructure validation
* Security validation

Run the standard suite with:

```bash
make test
```

Backend tests:

```bash
make test-backend
```

Coverage:

```bash
make test-coverage
```

Complete quality validation:

```bash
make quality
```

> Test counts and coverage percentages are deliberately not hard-coded in this README. They should be generated from the current repository and CI environment.

---

# 🚦 CI/CD

TITech uses GitHub Actions to automate engineering quality and delivery controls.

The intended pipeline includes:

```text
Git Push / Pull Request
          │
          ▼
    Dependency Setup
          │
          ▼
    Static Validation
          │
          ▼
  Lint / Formatting
          │
          ▼
       Testing
          │
          ▼
   Build Validation
          │
          ▼
 Security Validation
          │
          ▼
 Docker Validation
          │
          ▼
 Release / Deploy
```

Repository workflows are located under:

```text
.github/workflows/
```

The active workflows are the source of truth for the exact CI/CD jobs and gates.

---

# 🐳 Docker

Build the platform:

```bash
make docker-build
```

Start services:

```bash
make docker-up
```

View logs:

```bash
make docker-logs
```

Stop services:

```bash
make docker-down
```

Typical local services may include:

```text
Frontend      → localhost:3000
Backend API   → localhost:5000
MongoDB       → localhost:27017
Redis         → localhost:6379
Nginx         → localhost:80
```

Actual ports depend on the active Docker Compose configuration and environment.

---

# 🚀 Quick Start

## Prerequisites

Recommended development environment:

* Node.js 24.15.0+ (matches `.nvmrc`)
* npm 11.0.0+
* Git
* MongoDB
* Redis
* Docker / Docker Compose
* Make

Verify Node.js:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

## One-Command Installation

```bash
make install
```

---

## Start Development

Start the complete development environment:

```bash
make dev
```

Start the backend independently:

```bash
make dev-backend
```

Start the frontend independently:

```bash
make dev-frontend
```

---

# 🛠️ Developer Commands

## Installation

```bash
make install
make install-backend
make install-frontend
```

## Development

```bash
make dev
make dev-backend
make dev-frontend
```

## Quality

```bash
make lint
make lint-fix
make format
make quality
```

## Testing

```bash
make test
make test-backend
make test-unit
make test-coverage
```

## Docker

```bash
make docker-build
make docker-up
make docker-down
make docker-logs
```

Use:

```bash
make help
```

to inspect the commands currently exposed by the Makefile.

> The Makefile is the source of truth for supported command names. This README intentionally avoids hard-coded command counts.

---

# 🌐 Environment Configuration

## Backend

Create the backend environment configuration using the repository's environment template where available.

Example development configuration:

```env
NODE_ENV=development
PORT=5000
HOST=0.0.0.0

MONGODB_URI=mongodb://127.0.0.1:27017/community_savings
REDIS_URL=redis://127.0.0.1:6379

JWT_SECRET=replace-with-a-secure-secret
JWT_REFRESH_SECRET=replace-with-a-secure-refresh-secret
```

Production deployments should use managed secrets or a secure deployment configuration mechanism instead of committing `.env` files.

## Frontend

Example development configuration:

```env
VITE_API_URL=http://localhost:5000
VITE_API_HEALTH_PATH=/api/v1/health
VITE_API_READINESS_PATH=/api/v1/ready
VITE_ENVIRONMENT=development
```

Production builds require an explicit backend origin in `VITE_API_URL`/`VITE_API_BASE_URL`, unless the deployment intentionally implements the repository's same-origin `/api` proxy contract. The frontend no longer silently falls back to its own browser origin for a separately deployed backend.

Before starting the stack, run `npm run verify:runtime`, `npm run verify:api`, `npm run verify:auth`, and `npm run verify:deployment`.

Frontend environment variables must not contain secrets.

Anything prefixed with `VITE_` may be exposed to the client application.

---

# 🗄️ Data Architecture

TITech uses MongoDB through Mongoose.

The backend follows a layered architecture:

```text
Routes
  │
  ▼
Controllers
  │
  ▼
Services
  │
  ▼
Repositories
  │
  ▼
Models
  │
  ▼
MongoDB
```

Financial domains receive additional separation:

```text
Financial Operation
        │
        ├── Idempotency
        ├── Transaction
        ├── Ledger
        ├── Balance
        ├── Audit
        └── Observability
```

This reduces direct database manipulation from controllers and makes financial behavior easier to test, reason about, reconcile, and audit.

---

# 📊 Observability

Production financial infrastructure requires more than application logs.

TITech's architecture includes observability around:

* Application health
* Financial operations
* API behavior
* Errors
* Performance
* Transaction processing
* Background operations
* Infrastructure lifecycle
* Operational metrics

The platform is designed toward Prometheus-compatible metrics and enterprise monitoring integrations.

Recommended observability layers include:

```text
Application Logs
       +
Metrics
       +
Health Checks
       +
Audit Events
       +
Distributed Tracing
       +
Alerting
```

---

# 💳 Payments & Mobile Money

TITech is designed to operate as an orchestration layer between community financial institutions and external payment systems.

Conceptually:

```text
Member
  │
  ▼
TITech
  │
  ├── Financial Operation
  ├── Idempotency
  ├── Ledger
  ├── Balance
  ├── Reconciliation
  │
  ▼
Payment / Mobile Money Provider
  │
  ▼
Provider Callback
  │
  ▼
TITech Reconciliation
```

Provider integrations must account for:

* Authentication
* Callback verification
* Idempotency
* Duplicate callbacks
* Timeouts
* Retries
* Reconciliation
* Settlement
* Provider outages
* Transaction state transitions
* Regulatory requirements

External provider responses should not automatically be treated as final financial settlement without appropriate reconciliation and state validation.

---

# 🏦 Credit & Risk Intelligence

TITech's long-term opportunity extends beyond savings.

Digitized community financial behavior can potentially support improved risk assessment, subject to consent, privacy requirements, regulatory obligations, data governance, and model controls.

Potential intelligence layers include:

```text
Savings Behavior
       │
       ▼
Contribution History
       │
       ▼
Repayment Behavior
       │
       ▼
Cash-Flow Patterns
       │
       ▼
Transaction History
       │
       ▼
Risk Intelligence
       │
       ├── Risk Scoring
       ├── Fraud Signals
       ├── Portfolio Analytics
       ├── Credit Underwriting
       └── Capital Allocation
```

TITech does **not** equate data availability with automatic creditworthiness.

Production credit decisioning should incorporate:

* Explainability
* Consent
* Fairness
* Data minimization
* Regulatory compliance
* Human or operational oversight where appropriate
* Model monitoring
* Appropriate risk controls

---

# 🌍 African Market Opportunity

TITech is being developed for markets where community finance is economically important while digital financial infrastructure remains fragmented.

Potential customer segments include:

### Community Organizations

* SACCOs
* VSLAs
* Savings groups
* Cooperatives
* Chamas
* Community associations

### Financial Institutions

* Microfinance institutions
* Credit unions
* Digital lenders
* Banks
* Fintechs

### Institutional Partners

* NGOs
* Development-finance organizations
* Impact investors
* Government programs
* Financial inclusion initiatives
* Agricultural-finance programs

### Enterprise Customers

* Employers
* Cooperatives
* Community enterprises
* Merchant networks
* Distributed workforces

---

# 💼 Platform Business Model

Potential revenue streams include:

## SaaS

Subscription plans for institutions based on factors such as:

* Members
* Groups
* Transactions
* Features
* Compliance requirements
* Institution size

## Payments

Potential transaction-based revenue through eligible payment infrastructure and provider partnerships.

## Financial Infrastructure

Potential revenue from:

* Reconciliation
* Financial APIs
* Enterprise integrations
* Reporting
* Risk infrastructure
* Institutional tooling

## Data & Intelligence

Subject to applicable law, consent, privacy, and governance:

* Portfolio intelligence
* Risk analytics
* Institutional reporting
* Benchmarking
* Financial insights

## Capital Connectivity

Long-term potential to connect qualified community financial institutions and enterprises with appropriate sources of capital.

---

# 🧭 Product Evolution

TITech is progressing toward broader financial infrastructure.

```text
Stage 1
Community Savings
       │
       ▼
Stage 2
Digital Financial Infrastructure
       │
       ▼
Stage 3
Payments + Ledger + Reconciliation
       │
       ▼
Stage 4
Risk + KYC + AML + Fraud Intelligence
       │
       ▼
Stage 5
Institutional Credit Infrastructure
       │
       ▼
Stage 6
Capital Connectivity
       │
       ▼
Stage 7
African Community Finance Network
```

---

# 📚 Documentation

The `docs/` directory contains project documentation.

### Getting Started

* [`docs/DOCUMENTATION_INDEX.md`](docs/DOCUMENTATION_INDEX.md)
* [`docs/PRODUCTION_READY_README.md`](docs/PRODUCTION_READY_README.md)

### Production

* [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md)
* [`docs/PRODUCTION_READINESS_SUMMARY.md`](docs/PRODUCTION_READINESS_SUMMARY.md)
* [`docs/PRODUCTION_VERIFICATION_CHECKLIST.md`](docs/PRODUCTION_VERIFICATION_CHECKLIST.md)

### Engineering

* [`docs/GIT_COMMIT_GUIDE.md`](docs/GIT_COMMIT_GUIDE.md)
* [`docs/RELEASE_NOTES.md`](docs/RELEASE_NOTES.md)
* [Global scalability implementation master prompt](docs/scalability/TITECH_GLOBAL_SCALABILITY_MASTER_PROMPT_2026-10-21.md)
* [Capacity validation plan](docs/scalability/TITECH_CAPACITY_VALIDATION_PLAN.md)
* [Read-only k6 performance workload and safety contract](tests/performance/README.md)
* [Inclusive onboarding and insurance runbook](docs/REFUGEE_INCLUSIVE_INSURANCE_RUNBOOK.md)
* [21 October 2026 implementation and verification report](docs/reports/TITECH_CAPACITY_AND_INCLUSIVE_WORKFLOW_VALIDATION_2026-10-21.md)

### Platform & Legal

* [`docs/LEGAL_PAGE_IMPLEMENTATION.md`](docs/LEGAL_PAGE_IMPLEMENTATION.md)

### CI/CD

* [`docs/GITHUB_ACTIONS_FIX.md`](docs/GITHUB_ACTIONS_FIX.md)

### Project Review / Submission

* [`docs/CONTEST_SUBMISSION_SUMMARY.md`](docs/CONTEST_SUBMISSION_SUMMARY.md)

---

# 🔍 Repository Structure

A simplified representation:

```text
titech-community-capital-main/
│
├── backend/
│   ├── bootstrap/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── scripts/
│   └── tests/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── tests/
│
├── docs/
├── .github/
│   └── workflows/
├── docker/
├── Makefile
├── README.md
├── SECURITY.md
└── LICENSE
```

The exact repository structure may evolve as the platform is modularized.

---

# 🤝 Contributing

Contributions are welcome.

## Development Workflow

1. Fork the repository.
2. Create a feature branch.
3. Implement the change.
4. Add or update tests.
5. Run quality checks.
6. Commit using a clear message.
7. Push the branch.
8. Open a Pull Request.

Example:

```bash
git checkout -b feature/my-feature
```

Before submitting:

```bash
make quality
```

### Financial Code Changes

Changes affecting:

* Balances
* Wallets
* Transactions
* Ledger entries
* Loans
* Payments
* Reconciliation
* Settlement
* Idempotency
* Authentication
* Authorization

should include appropriate automated tests and receive additional review.

---

# 🔒 Responsible Financial Technology

TITech is financial infrastructure software.

Production deployment must therefore be accompanied by appropriate:

* Legal review
* Regulatory review
* Data-protection controls
* KYC/AML procedures
* Financial controls
* Payment-provider agreements
* Security assessments
* Disaster-recovery procedures
* Operational controls
* Incident-response procedures

> **Software readiness does not by itself constitute regulatory authorization, financial licensing, payment-provider approval, or permission to operate as a regulated financial institution.**

Organizations deploying TITech remain responsible for complying with applicable laws and regulations in their operating jurisdictions.

---

# 🚢 Deployment

TITech can be deployed across multiple environments depending on operational requirements.

## Local Development

```bash
make install
make dev
```

## Docker

```bash
make docker-build
make docker-up
```

## Cloud

The architecture can be adapted for environments such as:

* AWS
* Azure
* Google Cloud
* DigitalOcean
* Render
* Vercel

Cloud deployments should use environment-specific configuration, managed secrets, monitoring, backups, network controls, and appropriate security policies.

See:

[`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md)

---

# 🧭 90-Day Enterprise Implementation (2026-09-28)

The repository now carries the executable implementation contract for the 90-day production/pilot program. The authoritative sequence is **inspect → prove → stabilize → complete → integrate → verify → certify → pilot → operationalize**.

- Master execution plan: `docs/90-DAY_IMPLEMENTATION_MASTER_2026-09-28.md`
- Production scorecard: `docs/PRODUCTION_READINESS_SCORECARD_2026-09-28.md`
- SACCO pilot package: `docs/pilot/PILOT_DEPLOYMENT_PACKAGE_2026-09-28.md`
- Compliance review pack: `docs/compliance/COMPLIANCE_REVIEW_PACK_2026-09-28.md`
- Investor data-room index: `docs/investor/DATA_ROOM_INDEX_2026-09-28.md`
- Machine-readable status: `docs/90-DAY_STATUS_2026-09-28.json`
- Repeatable gate: `npm run titech:90-day-gate` (strict variant: `npm run titech:90-day-gate:strict`)

**Production approval remains an evidence gate.** The repository does not claim live MTN certification, live customer transactions, signed SACCO pilots, external legal/regulatory approval, security certification, or disaster-recovery proof unless dated evidence is attached.

# 🛡️ Production Readiness

TITech should be evaluated across multiple dimensions rather than using a single "production ready" label.

| Area           | Objective                                              |
| -------------- | ------------------------------------------------------ |
| Application    | Stable core workflows                                  |
| Financial Core | Atomic and auditable financial operations              |
| Security       | Authentication, authorization and secure configuration |
| Data           | Integrity, backups and recovery                        |
| Payments       | Provider integration and reconciliation                |
| Compliance     | Jurisdiction-specific regulatory controls              |
| Observability  | Logs, metrics, health and alerts                       |
| Infrastructure | Repeatable deployment                                  |
| Resilience     | Failure handling and recovery                          |
| Testing        | Automated regression protection                        |
| Operations     | Monitoring and incident response                       |
| Governance     | Access, audit and change control                       |

## Production Gate

Before a production financial deployment, validate:

```text
☐ Environment configuration
☐ Database connectivity
☐ Database indexes
☐ Financial transaction integrity
☐ Idempotency
☐ Authentication
☐ Authorization
☐ KYC / AML workflows
☐ Payment callbacks
☐ Reconciliation
☐ Backups
☐ Restore procedure
☐ Monitoring
☐ Alerting
☐ Security scanning
☐ Load / stress testing
☐ Disaster recovery
☐ Regulatory requirements
☐ Incident response
☐ Production verification checklist
```

---

# 📈 Current Engineering Direction

The project is transitioning from a community savings application toward broader **financial infrastructure**.

## Immediate Priorities

* Stabilize application bootstrap
* Keep frontend/backend dependencies deterministic
* Maintain reliable financial transaction boundaries
* Complete financial-domain automated tests
* Strengthen offline synchronization
* Harden provider callback processing
* Validate migration tooling
* Improve backup/restore procedures
* Strengthen security validation
* Maintain CI/CD reliability

## Next Priorities

* Database performance and scaling
* Redis-backed infrastructure where justified
* Payment-provider integrations
* Mobile-money integrations
* Stress and resilience testing
* Production observability
* Enterprise dashboards
* Feature flags
* Advanced reconciliation

## Strategic Priorities

* Institutional APIs
* Credit and risk infrastructure
* Advanced fraud intelligence
* Capital-provider integrations
* Cross-institution analytics
* Regional expansion
* Partner ecosystem
* Developer/API platform

---

# 🧠 Engineering Principles

### 1. Financial correctness before convenience

A fast incorrect financial transaction is worse than a slow failed transaction.

### 2. Server authority

Client-side state is never treated as authoritative for financial truth.

### 3. Idempotency by design

Retrying a financial request must not unintentionally create duplicate financial effects.

### 4. Auditability

Important financial and administrative actions should be traceable.

### 5. Explicit boundaries

Financial operations should have clear service and repository boundaries.

### 6. Secure by default

Secrets, permissions, and sensitive operations must be protected by default.

### 7. Observable systems

Critical operations should produce sufficient operational signals to diagnose failures.

### 8. Resilience by design

Critical infrastructure must account for retries, timeouts, duplicate events, partial failures, and recovery.

### 9. Africa-first, globally extensible

The platform is designed around African community-finance realities while maintaining an architecture capable of supporting broader emerging-market use cases.

---

# 📞 Support

### Documentation

Start with:

[`docs/DOCUMENTATION_INDEX.md`](docs/DOCUMENTATION_INDEX.md)

### Deployment

See:

[`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md)

### Security

See:

[`SECURITY.md`](SECURITY.md)

### Issues

Use GitHub Issues for:

* Bug reports
* Feature requests
* Engineering problems
* Documentation improvements

### Discussions

Use GitHub Discussions for:

* Architecture discussions
* Product ideas
* Community feedback
* Collaboration

---

# 📜 License

TITech Community Capital is released under the MIT License.

See [`LICENSE`](LICENSE) for the complete license text.

---

# 🏁 Project Status

**TITech Community Capital is an actively evolving financial technology platform.**

The project has progressed beyond a basic community savings application toward a modular architecture incorporating:

**Community Finance + Financial Transactions + Ledger + Wallets + Loans + Reconciliation + Payments + KYC/AML + Risk + Fraud + Observability + Enterprise Infrastructure**

Capabilities may have different implementation, testing, operational, and regulatory maturity levels.

Always verify:

* Current repository implementation
* Automated test status
* CI/CD status
* Security validation
* Production verification checklist
* Regulatory requirements

before describing any capability as production-ready.

---

# 🎯 Getting Started in 3 Steps

### 1. Install

```bash
make install
```

### 2. Start

```bash
make dev
```

### 3. Verify

```bash
make quality
```

Then open the frontend using the URL reported by the active development server.

---

# 🌍 Building the Financial Infrastructure for Africa

TITech's ambition is larger than digitizing savings groups.

The objective is to build infrastructure that allows community financial activity to become:

```text
VISIBLE
   ↓
DIGITAL
   ↓
STRUCTURED
   ↓
VERIFIABLE
   ↓
RISK-AWARE
   ↓
FINANCEABLE
   ↓
CONNECTED TO CAPITAL
```

> **TITech Community Capital — turning Africa's community financial activity into trusted digital financial infrastructure.**

---

**Version:** 2.1
**Status:** Active Development / Production Hardening
**Last Updated:** 03 October 2026
**Organization:** TITECH CAPITAL - SMC LTD (current legal-identity metadata is certificate-sourced; see `docs/organization/TITECH_CAPITAL_SMC_LTD_IDENTITY.md`)

## 2026-09-22 Enterprise Control Plane Additions

The repository now includes a bounded control-plane foundation for the parts of the master architecture that can be implemented and statically verified without external provider/cluster evidence:

- **Canonical financial workflow states:** payment settlement and offline synchronization are distinct, deterministic states.
- **Consent:** tenant-scoped, purpose-bound data sharing consent with recipient, category, validity and withdrawal controls.
- **Data provenance:** source, event, transformation, validation, confidence and consent references for important data.
- **Capital connectivity:** permissioned sharing requests with active-consent validation and four-eyes approval.
- **Operations:** tenant-scoped support/incident cases linked to payment, ledger, provider and reconciliation references with SLA targets.
- **Action-based RBAC:** control-plane API actions are independently authorized rather than relying only on screen visibility.
- **Tamper-evident audit:** append-only hash-chained audit records with verification support.

### Evidence boundary

This repository is **not labelled production-approved from source presence alone**. Live database/Redis behavior, provider certification, security penetration testing, disaster recovery, load/chaos testing, Kubernetes rollout, contractual and regulatory approval remain external evidence gates. See `TITECH_PLATFORM_TRUTH.md`.


## Web + Mobile Hosting

The canonical deployment path is documented in `docs/deployment/TITECH_WEB_MOBILE_HOSTING_IMPLEMENTATION_2026-09-29.md`. Production images use Node.js 24.15.x, the React/Vite PWA is served by Nginx, the API is exposed under `/api/v1`, Socket.IO is same-origin, and TLS is terminated at the production edge. MongoDB and Redis are externalized from the production compose profile so financial state is not tied to a single local datastore.

Run `npm run titech:hosting-gate` before packaging a release.

## Enterprise evidence control — 2026-10-07

**Status: SOURCE-HARDENED / PILOT-HARDENED — NOT PRODUCTION-APPROVED**

Run the master evidence gate with:

```bash
npm run enterprise:master-gate
```

Strict release mode (intentionally blocks until external evidence exists):

```bash
npm run enterprise:master-gate:strict
```

Authoritative readiness artifacts:

- `TITECH_MASTER_IMPLEMENTATION_REPORT_2026-10-07.md`
- `TITECH_NOT_YET_PROVEN_2026-10-07.md` (historical)
- `docs/evidence/implementation-handoff-2026-10-22.md` (current local verification handoff)
- `docs/evidence/production-readiness-matrix.csv`
- `docs/regulatory/regulatory-boundary-memo.md`
- `reports/titech-enterprise-master-gate.json`

The repository does not treat source-level checks, mocked tests, provider adapters, or documentation as proof of live financial operations. External provider, infrastructure, security, regulatory, pilot and commercial evidence remain separate release gates.

> **21 October 2026 education-campaign implementation:** A gated education-support campaign workflow has been added inside the existing app, reusing the canonical route registry, authentication/tenant authorization, action RBAC, refugee-serving institution registry, audit service, i18n provider and official theme tokens. It supports verified-partner metadata, campaign versioning and independent approval/publishing; it deliberately has no donation/payment/payout/ledger mutations. The feature flag defaults off. Focused native tests pass, but database/API/browser integration, atomic audit proof, human translation review, legal/privacy/safeguarding approval and dependency-backed build/test remain open; this is not production approval. See [`docs/education/TITECH_EDUCATION_CAMPAIGNS_IMPLEMENTATION_2026-10-21.md`](docs/education/TITECH_EDUCATION_CAMPAIGNS_IMPLEMENTATION_2026-10-21.md) and [`TITech_Capital_LTD_Education_Campaigns_Change_Discovery_2026-10-21.md`](TITech_Capital_LTD_Education_Campaigns_Change_Discovery_2026-10-21.md).

## P0/P1 remediation and release gates (28 October 2026)

The ordered technical/commercial release gates and Golden Money Path requirements are defined in [`docs/evidence/critical-gates-2026-10-28.json`](docs/evidence/critical-gates-2026-10-28.json). Use [`TITECH_END_TO_END_P0_P1_REMEDIATION_MASTER_PROMPT.md`](TITECH_END_TO_END_P0_P1_REMEDIATION_MASTER_PROMPT.md) as the copy-ready end-to-end remediation instruction. Run `npm run check:runtime`, `npm run titech:critical-gates`, and `npm run test:critical-gates` before dependency-backed tests. The source archive intentionally remains `NOT_READY` and `productionApproved=false` until the runtime, live transaction/provider, security/recovery, legal/partner and institutional-pilot evidence is reviewed.



## Public institutional conversion workflow — 29 October 2026

The public website now includes the source implementation for `/`, `/book-a-demo`, `/contact-us`, and `/chat-with-titech`. Demo and contact submissions use `POST /api/v1/public/institutional-leads`; super-admin staff can list requests and transition their status through the same route family. The chat page is a bounded, local guided FAQ—not live human chat or a connected AI service. Demo submission creates a request awaiting staff confirmation; it does not reserve a calendar slot or claim that a notification was delivered.

Before exposing the forms in a production deployment, the variable is documented in `backend/.env.example`; set it as a real deployment environment value containing the exact trusted website origin(s). The current limiter is process-local; production needs shared Redis/gateway rate limiting and the matching abuse monitoring proved under the actual deployment. Database indexes, persistent lead storage, route authorization, audit durability, browser E2E, notification delivery, and real calendar/human-chat integrations remain unverified until dependency-backed service integration tests are run. This feature does not change financial posting paths, activate payment providers, or change `productionApproved=false`. See `docs/evidence/public-conversion-workflow-2026-10-29.md`.


## Government and Community Development Programmes (PDM / Emyooga)

The current archive adds a disabled-by-default source foundation for tenant-scoped PDM and Emyooga programme records, documentary policy review, organisation/beneficiary verification and non-posting financing request workflows. See [`docs/government-programmes/README.md`](docs/government-programmes/README.md). This is not a complete PDM/Emyooga E2E implementation or production/government integration; all programme activation and money movement remain gated.
