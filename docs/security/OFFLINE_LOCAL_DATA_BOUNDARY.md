# TITech offline local-data boundary

**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Status:** Defense-in-depth source control; not a production security certification.

## Why this control exists

The browser offline outbox uses IndexedDB and integrity hashes. Hashing detects changes; it does not encrypt data at rest. A person or script with access to the same browser profile/origin may still be able to read locally stored data. Non-extractable Web Crypto keys, where used, must not be described as hardware-backed or XSS-proof.

## Applied guard

`shared/offline/sensitivePayloadPolicy.js` contains a shared field-name policy used by both:

- `frontend/src/offline/browserOutbox.js` before an event is hashed/persisted and when a queued event is revalidated; and
- `backend/modules/offline/services/offlineSyncService.js` before an event is accepted for synchronization.

The guard rejects high-risk property names for authentication material, government identity numbers/documents, refugee/asylum identifiers and documents, biometric templates, health/medical/claims records, payment-card security fields, personal phone/email fields, and raw document/file/attachment content. It returns only a field path and policy code; it does not include the rejected value in the error.

## Limits and required operating practice

This control checks property names only. It does not inspect free-text minutes, chat messages, filenames, URL contents, encoded blobs hidden inside a generic field, or semantic content. It is not a DLP engine, encryption layer, identity-verification mechanism or authorization control. Callers must still minimize payloads, use opaque server-issued references, obtain the required purpose-bound consent, use a trusted private device and avoid entering sensitive personal or financial information in offline free text.

The offline sync feature remains disabled by default and its server readiness gate remains `NOT_READY` until the real durable idempotency, receipt, device trust, transaction-boundary, financial processor and reconciliation dependencies are injected and verified. No offline financial posting, settlement or reconciliation is authorized by this guard.

## Tests

The client and server regression tests reject prohibited field names, including nested values, and continue to accept a minimal operational event containing an opaque meeting reference. These are unit/source-contract tests; IndexedDB browser persistence, database-backed synchronization, multi-device replay and browser E2E remain separate gates.
