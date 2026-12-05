# TITech PensionConnect — implementation status (5 December 2026)

**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Verified implementation in this source snapshot

A deterministic, provider-neutral three-source evidence comparison engine is now available at:

`backend/modules/pensionconnect/threeWayReconciliationEngine.js`

It compares a scoped employer contribution schedule, bank transaction evidence and pension-administrator allocation rows. It checks tenant/employer/scheme/period/batch scope, validates active purpose-specific consent input, requires SHA-256 source hashes, uses `BigInt` for integer minor-unit arithmetic, and rejects duplicate source transaction/allocation identifiers before counting them. It distinguishes verified bank-posted/settled evidence from provider acknowledgements, pending and unknown outcomes. It supports multiple bank remittances for one employer batch and member-level allocation aggregation. Equal batch totals do not conceal member-level under/over-allocation.

The engine emits `EVIDENCE_COMPARISON_ONLY`, `ledgerPosting: NOT_PERFORMED`, `pensionWriteback: NOT_PERFORMED` and `productionConnection: NOT_CONNECTED`. It does not mutate a bank, pension-administrator record, TITech member balance or TITech ledger.

Synthetic deterministic test coverage:

`tests/pensionconnect/threeWayReconciliationEngine.test.mjs`

The test suite covers perfect reconciliation, partial and missing allocation, employer underpayment, member mismatch despite equal aggregate totals, duplicate bank/allocation identifiers, reversal evidence, split remittances, aggregate remittance, provider-accepted versus unknown outcomes, cross-tenant rejection, revoked consent, currency mismatch, period mismatch, non-integer amount rejection and deterministic repeatability.

## Important implementation boundary

This is an **implemented and unit-tested calculation foundation**, not a complete E2E PensionConnect module. The current change does not add MongoDB persistence, source-file upload/virus scanning, canonical consent-service invocation, imports/job queue, API routes, frontend workspace, exception assignment/approval persistence, period close, institutional reports, partner acknowledgement or an external adapter. The calling service must fetch and validate consent through TITech's canonical consent authority; clients must never submit a self-asserted consent record as authoritative. Persistent idempotency across separate import requests still has to be implemented through the existing source-evidence repository and unique indexes.

## Zamara status

`DISCOVERY_ONLY` · `NOT_CONNECTED` · `NOT_PARTNER_APPROVED` · `PRODUCTION_DISABLED`.

Public Zamara Uganda material describes fund-administration and accounting services, but the public pages inspected do not provide a partner API contract. The member portal sign-in page is not an API specification. Do not scrape it, automate member login, guess endpoints or treat a local adapter as a live connection. Continue from the contract-first discovery record in `ZAMARA_INTEGRATION_SPEC.md` after written partner authorization, approved field mappings, technical specifications, credentials and a sandbox/UAT process are supplied.

## Next mandatory steps before any operational pilot

1. Bind import authorization to the existing persisted consent/data-sharing service.
2. Add tenant-scoped immutable evidence persistence and unique source-reference/hash indexes.
3. Add malware-scanned secure CSV/XLSX ingestion and schema-version validation.
4. Reuse BankConnect for verified bank source evidence and trace it to the canonical import record.
5. Add role-scoped APIs, persisted reconciliation runs, exception workflow and independent maker-checker approvals.
6. Add a permission-aware frontend workspace using the existing official theme tokens.
7. Add replica-set-backed MongoDB, API and browser E2E tests.
8. Complete written Zamara technical/partner authorization, partner UAT and security/legal approvals.

`productionApproved=false` must remain unchanged until TITech's canonical approval gate is satisfied.
