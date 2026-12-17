# TITech Community Capital — Full-platform E2E execution report

**Execution date:** 17 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Release invariant:** `productionApproved=false`

## 1. Scope and execution boundary

This execution used the owner-supplied `titech-community-capital-main.zip` snapshot. The ZIP contains no `.git` directory. Its ZIP comment is `1aa9f06cb4ddfbe1ea33cfb32b2f3567b2265c53`; this is archive metadata only and is **not** represented as a verified Git commit, remote `main` SHA or deployment SHA.

The input ZIP SHA-256 is recorded in `SOURCE_AND_DEPLOYMENT_IDENTITY.md`. A read-only `git ls-remote` attempt could not resolve `github.com` from the execution container. Direct container requests to Vercel/Render also failed DNS resolution. The web inspection of the Vercel URL returned the JavaScript-required shell; this is not browser E2E evidence. The Render health/readiness URLs were not retrievable through the available external inspection path. Therefore no live frontend/backend pass, deployment-SHA match, GitHub push, Vercel deployment or Render deployment is claimed.

## 2. Work actually applied

1. Hardened the existing safe-install port-owner guard for POSIX environments: it first uses `ss -ltnp`, then falls back to `lsof -nP -iTCP -sTCP:LISTEN -Fpcn` if `ss` is unavailable or cannot prove listener ownership.
2. The process guard fails closed when a protected listening socket has no visible PID or the process command line cannot be inspected. It does not kill processes and does not bypass the local port guard. The existing explicitly opted-in Render isolated-build exception is unchanged.
3. Added parser regression tests for IPv4/IPv6 listeners, both inspection formats, protected-port filtering and missing-PID fail-closed behavior.
4. Wired the new regression tests into the existing `test:safe-install-policy` package script.
5. Aligned the SaaS billing migration preflight with the repository runtime minimum (Node.js 24.15.0 or newer), rather than its earlier Node 20 check.
6. Updated active bootstrap/test runtime annotations that still said Node.js 20+ so they match the current repository engine contract.
7. Added the current execution evidence and file-change discovery to repository truth, implementation inventory and README documentation.

No authentication, refresh-token, tenant, RBAC, Redis, payment, ledger, reconciliation, route registry, financial schema or dashboard theme authority was replaced.

## 3. Verified source-level results

| Check | Result | Evidence boundary |
|---|---:|---|
| Safe-install policy + process-listener tests | 10/10 PASS | Native Node tests; includes new fallback parser cases |
| Official theme audit | 25/25 PASS | Static source audit; 96 non-brand CSS files; 17 dashboard theme contracts |
| Organization profile gate | 14/14 PASS | Source/profile contract; owner-provided identity values are not registry-authenticated |
| Official company contacts gate | 9/9 PASS | 381 frontend source/config files scanned |
| Financial static gate | PASS | 12 canonical financial files checked; not financial E2E |
| USSD contract gate | 10/10 PASS | Provider-neutral source contract only; not provider UAT |
| Render deployment contract gate | 32/32 PASS | Repository contract only; not live Render settings/logs/runtime |
| RBAC security gate | PASS | Repository static gate; not adversarial browser/API E2E |
| TITech implementation gate | PASS | Canonical bootstrap/theme source contracts only |
| Legal branding verification | 13/13 PASS | Source identity/legal-route contracts; not legal advice or registry verification |
| Dashboard/company/organization/zero-byte focused tests | 13/13 PASS | Native Node tests |
| USSD/offline focused suites | 27/27 PASS | USSD contract + offline outbox/backend policy tests; not full channel integration |
| Repository syntax gate | PASS | 2,714 JavaScript/TypeScript-family files parsed under Node 22.16.0 |

Detailed output is preserved in the generated `reports/*.json` files where applicable and in `TEST_RESULTS.md`.

## 4. Runtime and dependency status

The container ran Node `v22.16.0` and npm `10.9.2`. The repository requires Node `>=24.15.0` and npm `>=11.0.0`. The supported-runtime gate correctly returns BLOCKED. There is no project `node_modules` directory in the supplied archive, and the container does not provide Docker. Accordingly:

- Clean locked installation was not run.
- Backend Jest, frontend Vitest, ESLint and Prettier suites were not run.
- Backend dependency-backed startup/build was not run.
- Frontend Vite production build was not run.
- Compose/MongoDB/Redis integration was not run.
- Real browser, authenticated two-user Chat and cross-tenant Playwright E2E were not run.

The source manifests already declare `pino` in backend dependencies, `vite` in frontend development dependencies and Jest in backend development dependencies. Their runtime resolution and successful installation remain unverified in the required runtime.

## 5. Theme and identity findings

The archive already contains the official nine-colour palette, circular logo, centralized semantic tokens and explicit light/dark theme runtime. The current audit confirms 96 non-brand frontend CSS files use centralized tokens, 35 stylesheets define explicit dark-theme selectors, and 17 dashboard roots are covered by shared theme contracts. No broad CSS rewrite was warranted. The official product tagline remains **Community Finance. Stronger Together.**; the active frontend contact gate found no obsolete `BUILD LESS. PROVE MORE.` tagline in the 381 scanned frontend source/config files.

The organization profile contains `TITECH CAPITAL - SMC LTD`, ERN `80049233029029`, `titechcapital@gmail.com`, `+256782397907`, WhatsApp `+256772123546` and P.O. Box 601200. These remain owner-supplied profile records; the source audit does not independently authenticate registry status, licensing or postal/registered-office status.

## 6. Business capability boundaries

This execution does not establish end-to-end completion of institutional due diligence, maker-checker tenant provisioning, distinct SACCO/VSLA/Chama/ROSCA/cooperative lifecycles, KYC/consent, group financial-account mapping, payment-provider settlement, balanced posted journals, provider-statement reconciliation, institutional reports, exports or member statements. The existing static financial gate passing is not a substitute for the two-tenant financial golden-path test.

USSD remains contract-only/provider-neutral and must remain disabled for live financial actions until an authorised adapter, callback authentication, session persistence, provider/aggregator approval and operational UAT are evidenced. Offline outbox protections pass focused tests, but durable server synchronization, device trust/signatures, atomic financial acceptance, reconciliation and cross-channel concurrency proof remain open. TITechChat multi-instance Redis delivery and real authenticated two-user browser E2E remain unverified. Refugee/host-community workflows require legitimate institutional partners and purpose-specific consent. Insurer workflows require licence, appointment, product, data-sharing and regulatory evidence; this code execution grants none of those permissions.

## 7. Release verdict

**PARTIALLY COMPLETED — BLOCKED. NOT PRODUCTION APPROVED.**

`productionApproved=false` remains in force. The source-level changes and checks improve installer safety, runtime-contract consistency and evidence quality. Technical readiness, live deployment identity, MongoDB/Redis integration, browser E2E, full financial golden path, provider UAT, security penetration testing, backup/restore, institutional pilot acceptance and legal/regulatory approvals remain unverified or open.
