# Repository baseline and scope

**Assessment date:** 8 December 2026  
**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Source material

The working source was the uploaded ZIP, SHA-256 `a210c3eb3d1b58d8cb1ea0987a3c7ccf888ab5946d16cf9b8edb3a32fdb7d33a`. Its root contained 4,368 files and no `.git` directory. The four accompanying user prompts were treated as scope and acceptance guidance. The archive was not assumed to be synchronized with current GitHub `main`.

## Provenance limitations

Because no Git metadata is present, this assessment cannot verify the Git origin URL from `.git/config`, branch, current HEAD, remote `main` SHA, commit ancestry, uncommitted source modifications or whether a particular historical file content existed before zero-byte truncation. The archive comment is not authenticated Git evidence. No push or deployment was performed.

## Toolchain and environment

| Item | Observed | Required / status |
|---|---|---|
| Node.js | v22.16.0 | Repository pin `.nvmrc` 24.15.0; package requirement >=24.15.0 — BLOCKED |
| npm | 10.9.2 | >=11.0.0 — BLOCKED |
| Backend Jest | Not installed in archive environment | Backend CI cannot start |
| Frontend Vite | Not installed in archive environment | Frontend production build cannot start |
| Frontend Vitest | Not installed in archive environment | Frontend CI cannot start |
| MongoDB | No local `mongod` binary detected | DB integration not verified |
| Redis | No local `redis-server` binary detected | Redis recovery/integration not verified |
| Browser | Chromium binary detected | Playwright/Puppeteer packages are absent; browser E2E not run |

No dependency install was attempted with the unsupported Node/npm runtime. No lockfile regeneration or dependency upgrade was performed.

## Initial archive inventory

- 4,368 files.
- 206 zero-byte files.
- No Git metadata.
- Official brand profile, nine-colour palette, theme architecture, and light/dark theme configuration present.
- Existing canonical payment, financial, RBAC, dashboard and partner capability contracts present in the archive.

## Safety boundary

The work was limited to source/documentation remediation, focused Node-native tests and repository-local gates. No production database, external provider, live money movement, production credential, partner connector or regulatory process was activated.
