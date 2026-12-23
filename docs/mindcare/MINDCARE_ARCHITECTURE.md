# MindCare architecture — current source boundary (22 December 2026)

MindCare is an additive, fail-closed TITech programme discovery/policy domain. It is not a hospital, clinic, licensed treatment provider or clinical-record platform.

## Current source footprint

- Frontend: `frontend/src/pages/mindcare/MindCarePage.jsx` and its stylesheet provide informational discovery.
- Backend: `backend/modules/mindcare/mindcare.featureFlags.js` resolves separate capability gates for wellness content, community support, provider directory, appointments, clinical functionality, telehealth, crisis escalation and minors.
- Tests: `backend/tests/unit/mindcare/` plus discovery contracts; focused command `npm run test:mindcare` passed 10 tests.
- No separate clinical database, full participant intake API, clinical record, diagnosis, appointment engine, care-plan engine, telehealth provider, emergency responder or rehabilitation workflow was proven in this run.

## Architecture rules for subsequent development

1. Separate clinical records from the community-finance tenant/ledger domain; share authentication only with independent clinical authorization.
2. Enforce minimum-necessary collection, consent purpose/version, purpose-specific access grants and immutable read/write audit.
3. Clinical access requires verified professional identity, current scope/credentials, authorized facility and approved agreements.
4. Community workers and financial administrators must not acquire clinical privileges through group roles.
5. Never use diagnosis, counselling notes or clinical records for underwriting, savings-group access, loan eligibility or collections.
6. All assistance payments use existing financial transaction/payment/ledger/reconciliation services and store only minimal invoice/reference information.
7. Crisis/escalation and under-18 capabilities remain disabled until qualified legal, safeguarding, staffing and operational gates pass.

`productionApproved` is not configurable through MindCare flags and remains false.
