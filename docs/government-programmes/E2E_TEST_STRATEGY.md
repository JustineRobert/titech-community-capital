# E2E Test Strategy

## Unit layer

Run the pure policy tests for programme codes, 7 pillars, 18 seed categories, safe integer money, policy dates/provenance, programme-specific organisation types, member consent input shape, applicant types, UGX-only validation, review attestations, rejection reasons and funding references.

## Contract layer

The `government-programme-contract-gate.mjs` verifies route mounting/auth/tenant protection, action permissions, feature flags, external activation gate, transaction boundary, canonical consent call, no ledger/payment authority in the programme service, tenant indexes, route/navigation feature gating and theme-token use.

## Required integration layer (not yet run)

Use a replica-set test MongoDB and the actual Redis configuration as required by the host application. Prove creation, tenant isolation, consent grant/expiry/withdrawal, policy reviewer separation, org verification, beneficiary verification, application submission, maker-checker, duplicate handling, atomic audit persistence and unsupported-transaction failure.

## Required browser layer (not yet run)

Use the existing browser automation framework. Enable flags only in an isolated test environment, login as separately permissioned actors, create PDM/Emyooga drafts, test responsive/light/dark layouts, submit and review applications, test forbidden actions, refresh nested routes, and inspect network/API errors. A simulator is not an official government/telecom integration.

## Financial negative cases

Prove funding references do not change balances, create journals, initiate payout, or imply receipt/settlement. Keep all financial assertions server-authoritative.
