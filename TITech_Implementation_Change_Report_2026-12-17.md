# TITech Community Capital — implementation and change report

**Date:** 17 December 2026  
**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Source:** supplied `titech-community-capital-main.zip` (SHA-256 `16bd8a53b5f8b0688b5ec71fe8ff86007036ba76dc000ea9a90517177edb06e2`)

## Executive result

This archive-local increment applies a targeted offline payload data-minimization safeguard and creates source/test evidence for the current USSD/offline implementation boundary. It is **not** a completion of the full institutional, SACCO/VSLA/Chama/ROSCA/cooperative, payment, ledger, reconciliation or production-hardening programme.

**Release decision: `PARTIALLY COMPLETED — BLOCKED`.** Keep `productionApproved=false`. The uploaded archive has no `.git` metadata; no remote SHA, commit, PR, push or deployment identity was verified or changed.

## What changed and where to find it

### New code and policy

| Path | Purpose |
|---|---|
| `shared/offline/sensitivePayloadPolicy.js` | Shared recursive field-name policy for known high-risk offline payload fields |
| `docs/security/OFFLINE_LOCAL_DATA_BOUNDARY.md` | Documents what may not be persisted in unencrypted local browser storage and the mitigation limits |

### Modified code and tests

| Path | Change |
|---|---|
| `frontend/src/offline/browserOutbox.js` | Enforces the shared policy when creating an offline event and validating an existing queued event |
| `backend/modules/offline/services/offlineSyncService.js` | Independently validates offline payloads at the server boundary before acceptance |
| `scripts/tests/offline-outbox-owner.test.mjs` | Adds prohibited-field and permitted-minimal-payload regressions |
| `backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs` | Verifies a caller bypassing the browser is still rejected server-side |
| `docs/OFFLINE_SYNC.md` | Records the local-data policy and its limits |
| `TITECH_PLATFORM_TRUTH.md` | Adds a dated evidence-backed 17 December status record; prior dated history is preserved |
| `TITECH_IMPLEMENTATION_INVENTORY.md` | Adds a dated change summary and links to evidence |

### Evidence bundle

`docs/evidence/2026-12-17-ussd-offline-e2e/` contains the baseline, source/deployment identity, capability matrix, architecture/gap register, implementation report, cross-channel matrix, USSD provider UAT matrix, offline device/sync contract, RBAC/tenancy/consent matrix, E2E matrix, security review, deployment/rollback runbook, blocker register, test results, raw command logs and SHA-256 manifest.

## Step-by-step file discovery

1. Start at the root `TITECH_PLATFORM_TRUTH.md` and `TITECH_IMPLEMENTATION_INVENTORY.md` for dated platform claims and prior work. The newest record for this increment is at the top; older snapshots remain historical.
2. Inspect `frontend/src/offline/browserOutbox.js` for the existing IndexedDB v3 outbox, event creation and queued-event validation. This is the browser trust boundary.
3. Inspect `backend/modules/offline/services/offlineSyncService.js` for server-side event validation. This is the authoritative acceptance boundary and cannot rely on the browser's checks.
4. Inspect `shared/offline/sensitivePayloadPolicy.js` for the shared policy imported by both boundaries.
5. Inspect `scripts/tests/offline-outbox-owner.test.mjs` for client-side regression coverage and `backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs` for server-side bypass coverage.
6. Inspect `docs/OFFLINE_SYNC.md` and `docs/security/OFFLINE_LOCAL_DATA_BOUNDARY.md` for the policy, user-data boundary and residual risks.
7. Inspect `docs/evidence/2026-12-17-ussd-offline-e2e/` for executed results, capability status, external dependencies and rollout/rollback guidance.

## Verification actually executed

- Focused USSD/offline test command: **27 PASS / 0 FAIL / 0 skipped**.
- Full `npm run test:ci` attempt: **535 native TAP tests passed**, then the pipeline stopped at the backend Jest launcher because `backend/node_modules/jest/bin/jest.js` was absent. This is **not** a full CI pass.
- Official theme audit: **25 checks PASS**, 96 CSS files scanned, 17/17 dashboard theme contracts, zero hard-coded official palette values in scanned CSS.
- Organization profile: 14 checks PASS; company contact: 9 checks PASS; legal branding: 12 checks PASS.
- Financial static gate and RBAC security gate: PASS.
- Enterprise source syntax gate: PASS, 2,712 JS/TS-family files parsed.
- Runtime gate: BLOCKED (host Node 22.16.0/npm 10.9.2; repo requires Node >=24.15.0/npm >=11.0.0).
- Backend build: BLOCKED by missing package `pino`; frontend build: exit 127 because `vite` is absent.
- Production approval gate: BLOCKED; protected approval evidence absent.
- MongoDB/Redis integration, browser/Playwright E2E, provider UAT, production smoke and deployment SHA: NOT VERIFIED.

See `docs/evidence/2026-12-17-ussd-offline-e2e/TEST_RESULTS.md` and `command-logs/` for command output and exit codes.

## Theme and identity result

The existing official circular logo, nine-colour palette, semantic token system and light/dark theme architecture were preserved. The official theme source audit currently reports all 17/17 dashboard theme contracts passing. No new or competing theme system was introduced. Actual cross-browser visual testing was not possible in this run. The source includes the expected supplied organization name, ERN and contact details; these source checks do not independently certify company registry status.

## Important limitations

The added privacy rule checks **field names**, not arbitrary free text or encoded values. IndexedDB remains unencrypted at rest. The rule is supplementary and does not replace data minimization, device trust, server-side permission checks, secure device storage, consent, retention, XSS protection or a full threat model.

USSD remains provider-neutral contract-only, with no live provider credentials, shortcode or UAT. Offline sync remains fail-closed/`NOT_READY` until the existing server composition requirements are supplied and verified. Neither channel is activated by these changes.

## Applying these changes to GitHub safely

This ZIP is not a Git checkout. Do **not** initialize a new repository from it and overwrite the remote. Fetch the latest canonical GitHub `main` in a real Git clone, create a scoped feature branch, compare the files listed above with current remote versions, apply the relevant changes without overwriting later work, then use Node 24.15.0/npm 11, the canonical lockfile, full CI, database/Redis integration and Playwright E2E before opening a reviewed PR. No force-push or direct production deployment is authorized by this report.
