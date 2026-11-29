# SaaS Billing Release Readiness

**Current decision: NOT READY FOR PRODUCTION. `productionApproved=false`.**

This is the current readout; `BILLING_RELEASE_READINESS.md` contains the detailed gate-by-gate status and evidence links.

## What is complete in this increment

- All 22 reported zero-byte files under `backend/commercial/` are now populated and inventoried with before/after hashes.
- Plan, subscription, entitlement and invoice schema/service/repository foundations exist.
- Plan maker/checker, explicit subscription transitions, server-side invoice source resolution, exact minor-unit calculations, tax approval gate, idempotency keys and audit requirements are covered by new Node-native tests.
- A read-only migration evidence verifier exists and its success/failure/no-source-data contracts are unit-tested.
- Existing three billing dashboards and GET-only billing API remain preserved/read-only.
- Existing official identity, circular logo, nine-colour palette and light/dark theme tests/audits pass.

## Conditions still blocking an E2E SaaS Billing release

1. Register the new models and services through the canonical Express composition root and provide audited, authenticated, RBAC-protected write APIs.
2. Implement and verify an authoritative billing-account authority and source-backed usage/period invoice resolver.
3. Obtain and configure the approved tax policy resolver and commercially approved price catalogue.
4. Resolve the dormant payment integration boundary: existing `billingPayment.service.js` and `billingPayment.model.js` use CommonJS syntax in `.js` files under a backend package declared as native ESM, fail a native ESM import check, and have no direct source import references. A compatibility/migration decision and payment-model integration tests are required before reuse.
5. Implement payment initiation/callback verification, `UNKNOWN` timeout resolution, independently evidenced settlement, payment-to-invoice allocation and reversal.
6. Implement SaaS refunds, credit notes, collections, reminders, invoice PDF/receipt, notification delivery, reporting and operational jobs.
7. Prove community-finance ledger isolation and any future platform-owned financial posting through the existing canonical financial core.
8. Run Node >=24.15.0/npm >=11 dependency install, frontend and backend builds/tests, MongoDB replica-set transaction/index/migration tests, Redis/worker tests, browser E2E, security and performance suites.
9. Obtain separate finance, legal/tax, provider, operational and any required regulatory approvals.

## Safe deployment posture

Existing billing dashboards/API remain read-only. No actual price list, tax rate, payment success, settlement or invoice was manufactured. Live collection, settlement processing, refund initiation, automated collections and billing-ledger posting are disabled. No commit, push or deployment is claimed from the uploaded archive.
