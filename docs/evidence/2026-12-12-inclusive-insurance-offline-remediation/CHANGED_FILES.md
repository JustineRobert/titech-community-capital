# Changed-file discovery — 12 December 2026

## Application and test files changed

| Path | Change | Why it matters |
|---|---|---|
| `frontend/src/offline/browserOutbox.js` | IndexedDB version 3; compound owner/idempotency index; scoped duplicate checks; `store.add` rather than overwrite; Web Crypto-only IDs; strict JSON payload cloning; enqueue-time integrity validation; mutable delivery metadata allow-list; local `SYNCED` status prohibited | Improves browser-local queue isolation and integrity without bypassing backend authorization or financial controls |
| `scripts/tests/offline-outbox-owner.test.mjs` | Added payload-copy/tamper, unsafe JSON-value and immutable update tests | Proves local envelope safety contracts at the dependency-free unit-test layer |
| `docs/OFFLINE_SYNC.md` | Added 12 December explanation of outbox v3, idempotency, integrity checks, fail-closed server readiness and browser-storage data limits | Documents the actual boundary and prevents local queue state being mistaken for settlement |
| `TITECH_PLATFORM_TRUTH.md` | Added a dated archive-local progress entry at the top | Keeps the platform's current progress and release decision discoverable without rewriting earlier historical entries |
| `reports/official-theme-audit.json` | Refreshed source audit output | Records nine-color palette, CSS token coverage and 17 dashboard contracts |
| `reports/rbac-security-gate.json` | Refreshed static RBAC gate output | Records the focused static permission/security gate result |
| `reports/titech-implementation-gate-2026-10-02.json` | Refreshed implementation/bootstrap gate output | Records canonical bootstrap and theme contract result |
| `reports/official-company-contact-gate.json` | Refreshed source gate output | Records the approved tagline and canonical contact/identity wiring |

## New evidence folder

`docs/evidence/2026-12-12-inclusive-insurance-offline-remediation/`

- `BASELINE_AND_PROGRESS.md` — source provenance, current capabilities and blockers.
- `CHANGED_FILES.md` — this file.
- `TEST_RESULTS.md` — commands and observed outcomes.
- `SHA256SUMS.txt` — hashes of the source/evidence files; the final download archive checksum is supplied as a separate sidecar file.

## How to inspect the change

1. Open `frontend/src/offline/browserOutbox.js` and compare the IndexedDB upgrade, `enqueueOfflineEvent`, `normalizeOfflineEventUpdates`, `cloneJsonObject` and `verifyOfflineEventIntegrity` functions.
2. Open `scripts/tests/offline-outbox-owner.test.mjs` to review the new regression cases.
3. Open `docs/OFFLINE_SYNC.md` for the matching operating contract and the explicit server-sync blockers.
4. Open `reports/official-theme-audit.json` and `reports/official-company-contact-gate.json` for the source checks that were rerun.
5. Open `TITECH_PLATFORM_TRUTH.md` to see the new dated entry and older preserved historical findings.
6. Search `backend/.env.example` before deployment. Keep the sensitive programme/insurance/offline flags false until the evidence and approvals listed in the repository are complete.

## No-change areas intentionally preserved

The following were inspected and verified rather than rewritten because their canonical implementation and source gates already passed: `frontend/src/branding/brand.js`, `frontend/src/branding/officialContacts.js`, `frontend/src/branding/brand.css`, `frontend/src/branding/official-theme.css`, `frontend/src/branding/dashboard-theme.css`, `frontend/src/branding/theme.js`, `branding/TITECH_ORGANIZATION_PROFILE.json`, PDM/Emyooga, refugee partner, insurer and identity/KYC policy modules, canonical auth/tenant/RBAC middleware, and existing ledger/payment/reconciliation authorities.
