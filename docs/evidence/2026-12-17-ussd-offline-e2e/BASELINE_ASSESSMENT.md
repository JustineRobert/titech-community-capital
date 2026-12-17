# Baseline assessment — 17 December 2026

## Source identity

- Input: `titech-community-capital-main.zip`
- Input SHA-256: `16bd8a53b5f8b0688b5ec71fe8ff86007036ba76dc000ea9a90517177edb06e2`
- ZIP comment metadata: `66ba9bbc8004d33aab73eae79d8024611bb54411` (not verified as a Git commit)
- The extracted source contains no `.git` directory.
- `git status --short --branch` returns `fatal: not a git repository`.
- Remote URL in package metadata: `https://github.com/JustineRobert/titech-community-capital.git`.
- No local branch, HEAD, remote `main` SHA, ancestry, commit, push, PR merge or deployment SHA can be established from this archive.

## Runtime and dependencies

- Observed Node.js: `v22.16.0`.
- Observed npm: `10.9.2`.
- Repository engine declaration: Node `>=24.15.0`, npm `>=11.0.0`.
- No `node_modules` directory was supplied in the archive.
- The host runtime is below the required version. A clean install and full production build were not treated as valid release evidence.
- MongoDB, Redis, provider UAT and authenticated browser infrastructure were not supplied for this archive-local execution.

## Product and architecture

- Product: **TITech Community Capital**.
- Organization profile: **TITECH CAPITAL - SMC LTD**.
- Tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Canonical stack remains React/Vite, Express ESM, Mongoose/MongoDB, Redis, existing JWT/HttpOnly refresh-cookie authentication, RBAC, tenant context, payment/ledger/reconciliation services.
- No parallel authentication, ledger, application or theme V2 authority was introduced.

## Verified baseline gates

- Official theme audit: PASS; nine palette colors; 96 CSS files scanned; 17/17 dashboard theme contracts; zero hard-coded official palette occurrences in scanned CSS; explicit light/dark coverage.
- Organization profile gate: PASS, 14 checks.
- Official company-contact gate: PASS, 9 checks.
- Legal-branding verification: PASS, 12 checks.
- USSD provider-neutral contract suite: 10/10.
- Offline outbox ownership suite before this increment: 8/8.
- Offline backend contract suite before this increment: 6/6.

## Release posture

The archive contains source contracts for USSD and offline synchronization, not verified live channels. USSD provider adapters and the canonical `ussdChannelService` are not configured in the active route. Offline synchronization has explicit readiness dependencies and the singleton reports `NOT_READY` when they are absent. Both USSD and offline flags remain disabled in environment templates. `productionApproved=false` remains mandatory.
