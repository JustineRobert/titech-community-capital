# TITech USSD and offline-first execution status — 10 December 2026

## Current evidence

The native `scripts/ussd-contract-gate.mjs` passes. Its output classifies the capability as `IMPLEMENTED_CONTRACT_ONLY`, with `providerVerified=false`, `networkVerified=false` and `productionApproved=false`. This is a contract/source check, not proof of real telecom connectivity or successful live financial operations.

### USSD source

- `backend/modules/ussd/ussd.routes.js` mounts the canonical callback route and checks `TITECH_USSD_ENABLED === 'true'` before processing.
- Provider callbacks must pass provider-specific verification/normalization/serialization contracts.
- Provider allowlisting is explicit and empty by default; `backend/modules/ussd/ussd.provider-registry.js` contains no fabricated MTN/Airtel adapter.
- Financial USSD actions are separately gated by `TITECH_USSD_TRANSACTION_FEATURES_ENABLED`.
- No MTN Uganda or Airtel Uganda production credentials, short code, provider agreement, UAT or certification were supplied or verified.

### Offline source

- `frontend/src/offline/browserOutbox.js` provides a versioned IndexedDB queue with tenant/user/device ownership indexes, idempotency identifiers, bounded payload size and SHA-256 integrity hashing via Web Crypto.
- `frontend/src/hooks/useOfflineSync.js` scopes queue operations to the currently authenticated tenant/user/device and submits to the versioned offline API.
- `backend/modules/offline/services/offlineSyncService.js` is an injected synchronization orchestrator with device validation, idempotency, event-hash verification and financial-operation transaction-boundary requirements.
- The meetings workspace currently permits consented local minutes drafts and correctly labels them as local/pending rather than server-confirmed.

## Important security gap

The active browser outbox hashes events but does **not** encrypt their payloads at rest. A separate `frontend/src/offline/crypto.js` is legacy CommonJS-style code and is not integrated into the active browser outbox or a proven device-key lifecycle. Do not describe the existing local queue as encrypted. Do not queue sensitive member or financial payloads on untrusted devices until browser encryption, secure key lifecycle, logout/revocation cleanup and threat-model tests are implemented and verified.

## Release boundaries

- Keep `TITECH_USSD_ENABLED` disabled until a real provider adapter, credentials, commercial authorization, callback verification, network allowlisting, sandbox UAT and certification are evidenced.
- Keep financial USSD actions separately disabled until canonical financial authorization, provider outcomes, settlement evidence, ledger and reconciliation paths pass integration testing.
- Offline local capture must never mean server acceptance, ledger posting or settlement. Pending local events require server-side authorization and idempotent processing.
- Do not treat a gateway simulator as proof of telecom connectivity.

## Not verified in this workspace

No telecom provider test, feature-phone session, real IndexedDB browser restart, offline cryptographic storage test, authenticated sync API test, transaction-backed MongoDB/Redis test, financial golden-path proof or production deployment was run. The current contract gate passing does not close these operational dependencies.
