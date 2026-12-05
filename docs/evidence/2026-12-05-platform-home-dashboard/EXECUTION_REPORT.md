# TITech Community Capital — Platform Home and Billing Dashboard Remediation

**Execution date:** 5 December 2026 (Africa/Kampala)  
**Source supplied:** `titech-community-capital-main.zip`  
**Scope:** Platform Home service discovery, authenticated navigation, Billing Control Centre return navigation, route/theme contracts and evidence capture.

## 1. Executive result

The uploaded repository snapshot already contains the canonical authenticated `/platform` route and a separate role-guarded `/platform/billing` route. The active browser entry point is `frontend/index.html` → `frontend/src/main.jsx` → `frontend/src/routes/AppRoutes.jsx`. `frontend/src/App.jsx` is a separate legacy/alternate router and is not referenced by `frontend/index.html`.

The remediation improves the existing Platform Home rather than adding a duplicate router or replacing the billing screen. It adds a Platform Home entry to the existing authenticated navigation registry, improves service discovery using the registry's current role filtering, and adds a return link from the read-only Platform Billing Control Centre.

**The reported live `/platform` failure was not reproduced in this environment, and its runtime root cause is not established.** No process was listening at `127.0.0.1:3000`; both direct local HTTP probes failed to connect. The active source router registers `/platform`. This means the missing route is not supported as the source-level explanation for this particular ZIP snapshot. A stale server/build, alternate checkout, alternate entry point, browser cache/service worker or deployment mismatch remains possible but unverified.

## 2. Source identity and repository limitations

- The delivered source is an exported ZIP, not a Git working tree. There is no `.git` directory, so branch, local HEAD, remotes, working-tree status, commit creation and push status cannot be verified.
- The archive comment contains `e52d73fa4496d30d136280b0be51e90d968a2f36`; this is recorded only as archive metadata and is **not** treated as verified Git HEAD.
- The application requires Node.js `>=24.15.0` and npm `>=11.0.0` (`.nvmrc` is `24.15.0`). The execution environment supplied Node.js `v22.16.0` and npm `10.9.2`.
- `frontend/node_modules` and `backend/node_modules` are absent. Consequently a Vite production build, app startup, browser-driven E2E, backend/database integration or actual theme screenshot capture could not be completed here.

## 3. Implemented changes

### Platform Home

- Reworked `frontend/src/pages/platform/PlatformHomePage.jsx` into a service discovery centre with service search, category filters, responsive service cards, role-derived session context, and useful empty states.
- Service cards are derived only from `getNavigationItems(Boolean(user), roles)` and existing discovery metadata. No demo records or invented service catalogue entries were added.
- Cards say **Route registered**, not “operational” or “available”, because route existence does not prove backend readiness, provider connectivity, insurer authorization, settlement or regulatory approval.
- Added an explicit assurance statement that the backend remains authoritative for every protected action.
- Presented the official company contact and postal details from the central brand profile rather than copying contact strings into a second configuration source.
- Rebuilt `PlatformHomePage.css` as a responsive workspace inspired by the supplied service-discovery reference: search/category navigation, hero area, service-card grid and responsive breakpoints. Styling uses the established TITech semantic colour/theme tokens.

### Navigation and route integration

- Added `Platform Home` to the canonical authenticated `NAVIGATION_REGISTRY` using the existing `/platform` route and `Compass` icon.
- Added the corresponding icon mapping to the existing `AdminLayout`; no second navigation or permission system was created.
- Updated the route contract to assert that every registered navigation destination, including `/platform`, is present in the canonical `AppRoutes` router.
- Kept `/platform` under the existing `ProtectedRoute` / `ProtectedLayout` and retained the dedicated `BillingRoleRoute` around `/platform/billing`.

### Billing Control Centre

- Removed a duplicate brand-logo icon in the Billing header.
- Added a Platform Home return link on the `/platform/billing` presentation only.
- Kept billing read-only. No payment initiation, invoice issuance, subscription mutation, refund, settlement approval or ledger-posting control was introduced.
- Added responsive and keyboard-focus styling using the existing semantic theme tokens.

### Regression contracts

- Expanded Platform Home and billing contract tests for navigation, official identity/tagline, contact presentation, return navigation and preservation of read-only billing controls.

The exact source-file inventory is in [`CHANGE_DISCOVERY.md`](./CHANGE_DISCOVERY.md).

## 4. Route and deployment findings

| Check | Evidence | Result |
|---|---|---|
| Browser HTML entry | `frontend/index.html` references `/src/main.jsx` | Verified |
| Active router | `main.jsx` imports `routes/AppRoutes.jsx` | Verified |
| `/platform` registration | `ROUTES.PLATFORM_HOME` and `PlatformHomePage` route are present under `ProtectedRoute` | Verified in source |
| `/platform/billing` registration | Separate `BillingRoleRoute` for Platform Admin, Finance Officer and Finance Auditor | Verified in source |
| Billing UI destination | Existing component uses canonical billing read API endpoints | Source contract passed |
| Vercel SPA fallback | `frontend/vercel.json` includes filesystem handling followed by `/index.html` fallback | Configuration present; not deployment-tested |
| Nginx SPA fallback | Production Nginx config contains a root location block; actual deployment not tested | Configuration present; not deployment-tested |
| Local runtime | Port 3000 was not listening; both HTTP probes failed to connect | Not reproduced |
| Production deployment | No deployment credentials or verified live deployment evidence supplied | Not verified |

Do not simply redirect `/platform` to billing or suppress Not Found. First confirm that the deployment is serving this exact source bundle and that the browser is using the same Vite/Vercel project root. Check running processes, build identity, console/network failures, direct URL refresh, service-worker caches and deployment aliases in the actual target environment.

## 5. Automated checks executed

### Passed

| Check | Result |
|---|---|
| `node --test scripts/tests/*.test.mjs scripts/billing-dashboard-contract.test.mjs` | **91 passed, 0 failed, 0 skipped** |
| `node scripts/official-theme-audit.mjs` | **PASS** — nine palette values, explicit light/dark modes, 87 non-brand CSS files scanned, zero occurrences of official palette hex literals outside brand files |
| `node scripts/organization-profile-gate.mjs` | **PASS** — legal name, ERN, contact provenance and `productionApproved=false` checks |
| `node scripts/official-company-contact-gate.mjs` | **PASS** — company contacts, postal-address treatment, shared contact source and current tagline |
| `node scripts/titech-brand-gate.mjs` | **PASS** — official theme, palette, logo and deployment-copy integrity; also reports a warning about 1,555 non-official colour literals that still require component-by-component semantic review |
| `node scripts/titech-implementation-gate.mjs` | **PASS** — canonical bootstrap and brand contract |
| `node scripts/security-static-gate.mjs` | **PASS** — dependency-free source contracts for browser credential storage, webhook signature/replay controls and repository secret boundaries; this does not claim SAST/DAST clearance |
| `node scripts/financial-static-gate.mjs` | **PASS** — 12 canonical financial files checked |

### Failed or blocked — not hidden

| Check | Result | Finding |
|---|---|---|
| `node scripts/titech-rbac-gate.mjs` | **FAIL** | Eleven reported gaps: live-user re-resolution; canonical permission-policy resolution; legacy-role canonicalization; session invalidation after role/tenant/status changes; pending group-membership state; group-membership approval and rejection lifecycle; account-verification gate on group APIs; permission-protected role mutation; explicit cross-tenant role-mutation denial; and central audit of role mutation. |
| `node scripts/titech-phase-gate.mjs` | **BLOCKED** | No explicit PASS/SIGNED evidence for provider certification, operational drill or pilot acceptance; available records still contain NOT_EXECUTED/TBD. |
| `node scripts/titech-supported-runtime-gate.mjs` | **BLOCKED** | Node/npm are below the declared minimum. |
| `node scripts/security-audit.mjs` | **BLOCKED** | Dependency vulnerability audit could not run because root/frontend/backend dependencies are not installed in this exported snapshot. |
| Vite production build | **NOT RUN** | Required dependencies are absent and Node/npm are below the required versions. |
| Browser E2E and screenshots | **NOT RUN** | No local frontend process, compatible runtime/dependencies or browser test session was available. |
| MongoDB/Redis and payment-provider integration | **NOT VERIFIED** | No runtime credentials, services or sandbox evidence supplied in this execution. |

## 6. Brand and organization identity

The active identity remains:

- Product: **TITech Community Capital**
- Registered organization: **TITECH CAPITAL - SMC LTD.**
- Tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- ERN: **80049233029029**
- Postal correspondence: **P.O. Box 601200**
- Email: **titechcapital@gmail.com**
- Telephone / WhatsApp: **+256782397907** and **+256772123546**

The active frontend brand contract already uses the current tagline. Older documents may contain the superseded phrase; historical evidence is not silently rewritten. The organization/profile gate also preserves the source's caveat that registration-certificate details were supplied but not independently authenticated by this code change.

The official nine-colour palette and explicit light/dark semantic token system passed the theme audit. The new pages use those shared tokens. This work does not claim that every individual dashboard has undergone a visual browser review.

## 7. Security, financial and product readiness

No authentication implementation, refresh-token storage, RBAC middleware, tenant authority, Redis namespace, ledger, payment lifecycle, audit authority, financial record or migration was modified by this dashboard-focused change. Existing protected route guards remain in place. Frontend filtering and navigation are presentation only; backend authorization remains authoritative.

The current repository's RBAC gate and P0 phase gate expose outstanding issues that must be remediated and proven before a production or controlled financial pilot decision. Provider connectivity, MTN/Airtel/bank settlement evidence, insurer authorization, institutional agreements, independent security assessment, legal/regulatory review, operational drills, disaster recovery and pilot acceptance are not established by this UI change.

**Production decision: NOT APPROVED. `productionApproved=false` must remain unchanged.**

## 8. Recommended next execution sequence

1. Use the repository's declared runtime: `nvm install 24.15.0 && nvm use 24.15.0`, then install/use npm 11 or later.
2. From the repository root, run `npm run install:all` (the repository's existing safe-install workflow).
3. Run `npm run check:runtime`, `npm run check:all` and `npm run build`; resolve any actual failures without weakening the gates.
4. Start the platform using the existing `npm run dev` orchestration. Confirm which process owns port 3000 and record the exact source path and build identity.
5. Run authenticated browser E2E for direct `/platform`, direct `/platform/billing`, refresh, navigation, back/forward, role denials, session expiry and Tenant A/Tenant B isolation. Capture actual screenshots in light and dark modes.
6. Remediate the eleven RBAC findings and the P0 provider-certification, operational-drill and pilot-acceptance blockers using the canonical services and signed external evidence.
7. Re-run financial, security, backup/restore, reconciliation and production-approval gates. Keep production disabled until each gate has evidence.

## 9. Git and deployment status

This delivery is an updated ZIP built from the uploaded source snapshot. It is not committed or pushed to GitHub. No live Vercel or other deployment was performed or verified. Apply the returned source ZIP to a Git working copy only after reviewing its change manifest and reconciling any newer local or remote changes.
