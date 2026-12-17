# Changed-file discovery — 17 December 2026

## Added

| Path | Purpose |
|---|---|
| `shared/offline/sensitivePayloadPolicy.js` | Shared privacy field-name policy |
| `docs/security/OFFLINE_LOCAL_DATA_BOUNDARY.md` | Local storage/security boundary documentation |
| `docs/evidence/2026-12-17-ussd-offline-e2e/*` | Baseline, architecture, implementation, test, security, deployment, blocker, command-log and checksum evidence |
| `TITech_Implementation_Change_Report_2026-12-17.md` | Standalone summary, changed-file discovery, actual results and safe remote-application instructions |

## Modified

| Path | Change |
|---|---|
| `frontend/src/offline/browserOutbox.js` | Enforce shared policy on event creation and queued-event validation |
| `backend/modules/offline/services/offlineSyncService.js` | Repeat policy at the server trust boundary before accepting events |
| `scripts/tests/offline-outbox-owner.test.mjs` | Add client-side prohibited-field and safe-payload regressions |
| `backend/tests/unit/inclusive-onboarding/offline-contract.test.mjs` | Add server-side client-bypass regression |
| `docs/OFFLINE_SYNC.md` | Document new local-data policy and current release boundary |
| `TITECH_PLATFORM_TRUTH.md` | Add a dated source, test, theme and release truth section |
| `TITECH_IMPLEMENTATION_INVENTORY.md` | Add a dated summary of the new offline payload privacy guard and evidence package |

## Unmodified by design

- Brand manifests, palette, circular logo, semantic CSS and theme runtime. Existing gates already pass with nine official colors and 17/17 dashboard theme contracts; no visual rewrite was justified by source evidence.
- Authentication, session, tenant, RBAC, payment, ledger, reconciliation, USSD routing and provider adapters.
- Environment feature flags and `productionApproved=false`.
- Historical documentation snapshots. Older dated references to the retired slogan were not rewritten as if history had been different; the active product identity/tagline remains the current contract.

## Apply this patch to remote main

The ZIP is not a Git checkout. Fetch remote `main`, inspect current source and apply these file paths through a scoped feature branch/PR. Do not overwrite later remote changes. Validate exact imports and rerun the supported-runtime CI before merging.
