# Remaining blockers — current 22 December 2026 assessment

## P0 — repository, runtime and builds

- Obtain a clean Git checkout, verify the current remote `main` SHA and reconcile this archive's documentation deltas without overwriting later work.
- Execute with Node 24.15.0 and npm 11+; perform clean installation according to the root/backend/frontend lockfile layout.
- Install locked dependencies and rerun backend Jest, frontend Vitest, lint/format, backend/frontend builds and the full CI/release chain.
- Resolve legacy `backend/PRODUCTION_IMPLEMENTATION_v2.js` and `backend/app.cjs` only after ownership/call-graph review. Review all 201 zero-byte entries; do not delete as a bulk cleanup.
- Review 207 missing-local-import warnings from repository runtime-import audit.

## P0 — infrastructure and integrated E2E

- Provision test MongoDB replica set and Redis, verify bootstrap/readiness, transaction rollback, indexes, Redis session and multi-instance Socket.IO behavior.
- Complete distributed TITechChat Redis adapter and authenticated two-user Playwright E2E.
- Complete authenticated cross-tenant/role adversarial API and browser tests.
- Complete database-backed institution KYB/approval/tenant provisioning and member KYC/consent journeys.
- Complete distinct SACCO, VSLA, Chama, ROSCA and cooperative lifecycle journeys and group account mapping.
- Prove contribution → provider attempt → independent settlement evidence → immutable financial transaction → balanced journal → receipt → reconciliation; include timeout UNKNOWN, duplicate callbacks, concurrency and reversal tests.
- Complete browser IndexedDB/service-worker, device trust/revocation, replay/conflict, reconnect and two-device offline E2E. Review local offline data encryption/privacy design.

## P0/P1 — provider, operational and external evidence

- MTN Mobile Money provider sandbox/merchant product credentials, callback/status UAT and settlement statements; MTN USSD shortcode/aggregator/test SIM and separate signed callback adapter.
- Airtel country/product-specific authorization, shortcode/API documentation and UAT. M-Pesa and participating bank contracts and country/product-specific UAT.
- UbuntuFloat agent provider identities, lender contracts/product decisions, authorized disbursement/repayment mandates and reconciliation.
- MindCare professional/facility authorization, content review, safeguarding, crisis operation and legal approval before clinical capabilities.
- Authorized insurer/intermediary agreements and scope for insurance flows; no software-only authority.
- Qualified language/domain/legal reviewers; 2,370 translation entries pending review, 819 critical domain approvals, 189 legal approvals, English source approval, Arabic RTL visual acceptance and cross-locale browser E2E.
- Uganda legal/privacy/regulatory role review, institutional partner agreements, pilot objectives and independent acceptance.
- Verify live Vercel/Render SHAs, environment names, health/readiness, MongoDB/Redis, logs, alerts, backups, restore and rollback.

All live-money and high-risk capabilities remain disabled. `productionApproved=false`.
