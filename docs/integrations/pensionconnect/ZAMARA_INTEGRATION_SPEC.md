# TITech PensionConnect — Zamara Uganda integration discovery and contract

**Discovery date:** 4 December 2026  
**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.  
**Status:** `DISCOVERY_ONLY` · `NOT_CONNECTED` · `NOT_PARTNER_APPROVED` · `PRODUCTION_DISABLED`

## 1. Purpose and system boundary

PensionConnect is a proposed provider-neutral institutional evidence and reconciliation capability. Its first target is a partner-authorized exchange with Zamara Uganda. It is intended to compare three separately sourced records:

1. Employer contribution obligations and member allocation schedules.
2. Verified bank/payment settlement evidence.
3. Pension-administrator receipts and member allocation/ledger-posting evidence.

TITech may validate, reconcile, explain exceptions and produce auditable reports. The pension administrator remains authoritative for member scheme records, allocation, benefit calculations, policy/benefit decisions and its own accounting. A TITech import is evidence, not a pension posting, bank settlement, TITech cash movement or member-balance mutation.

## 2. Public discovery actually established

The publicly accessible Zamara Uganda Fund Administration and Accounting page describes:

- Member data maintenance, benefit calculations and member communication.
- Scheme account preparation, bookkeeping and annual account preparation.
- Pension payroll maintenance and database management.
- Member web access and interactive financial-planning/retirement tools.

Source: <https://zamaragroup.com/ug/our-solutions-uganda/fund-administration-and-accounting-services-uganda/>

The public Zamara Uganda sign-in page presents a member portal login using Scheme Code, Member No and Password. It does not expose an API contract in the public page inspected.

Source: <https://www.zamara.co.ug/pension/>

A separate Zamara product page under the **Kenya** site describes ZPAS as a pension administration platform built on Microsoft Dynamics 365 Business Central and Microsoft Azure, with integration capabilities. That Kenya page is not evidence that the Uganda operation uses ZPAS or the same architecture; do not copy its technology assumptions into the Uganda adapter.

Source: <https://zamaragroup.com/ke/business/technology-solutions/zpas>

### What remains unconfirmed

No publicly accessible Zamara Uganda technical contract was identified in this discovery for an API, OAuth/client authentication, webhook, sandbox, SFTP/host-to-host exchange, file schema, contribution upload endpoint, member-allocation export, rate limit or partner onboarding process. This is a statement about the public material inspected, not a claim that Zamara does not provide private partner interfaces.

The Zamara member portal must not be scraped, automated or accessed using member credentials. TITech must not guess undocumented endpoints or represent a local adapter as a live Zamara connection.

## 3. Integration state machine

Use explicit states and evidence:

| State | Meaning |
|---|---|
| `NOT_REQUESTED` | No partner integration request exists. |
| `DISCOVERY_ONLY` | Public service information reviewed; no technical contract. |
| `PARTNER_CONTACT_PENDING` | A named partner contact/meeting is being pursued. |
| `CONTRACT_PENDING` | Written data, security, operational and technical contract is awaited. |
| `SANDBOX_PENDING` | Partner-approved test environment and credentials are awaited. |
| `CONTRACT_REVIEWED` | Partner-issued schemas, authentication and operations contract reviewed and versioned. |
| `SANDBOX_TESTING` | Only partner-authorized synthetic/sandbox data is being tested. |
| `SANDBOX_VERIFIED` | Contract tests and partner acceptance evidence are recorded. |
| `PRODUCTION_APPROVAL_PENDING` | Operational, security, legal, privacy and partner sign-offs are incomplete. |
| `CONNECTED_READ_ONLY` | A specifically authorized, read-only production exchange is proven. |
| `SUSPENDED` | Connection is disabled while retaining audit/provenance. |

Do not progress a state because a configuration field, code adapter or local mock exists. Store partner evidence reference, contract version, reviewer, decision date and scope for each promotion.

## 4. Three-source evidence contract

### Source A — employer contribution schedule

Minimum logical fields:

- Tenant, employer, pension administrator and scheme references.
- Employer payroll-batch reference and contribution period.
- Pseudonymous member reference issued/approved for the exchange.
- Employee contribution amount, employer contribution amount and optional voluntary contribution amount.
- Expected total in integer minor units and ISO-style currency code.
- Expected remittance date and payment/batch reference.
- Source filename, SHA-256 digest, schema version, import time and consent/data-sharing reference.

Contribution percentages and employee/employer split rules are scheme-specific. Do not hardcode statutory or scheme rates into a generic adapter.

### Source B — bank/payment evidence

Minimum logical fields:

- Approved bank/account reference and statement/import ID.
- Transaction reference, booking/value dates and source timezone.
- Amount in integer minor units, currency, debit/credit direction and normalized narrative/reference.
- Source row identifier and source file hash.
- Verification status and origin (bank API, partner-approved file, or other documented source).

A parsed statement line is not automatically cleared funds. Preserve the existing BankConnect status and approval boundaries. No payment initiation, beneficiary instruction or ledger posting is part of PensionConnect discovery.

### Source C — pension administrator allocation evidence

Minimum logical fields:

- Administrator, scheme, employer and pension receipt references.
- Receipt/remittance date, period and currency.
- Pseudonymous member reference and allocated employee/employer/voluntary amounts.
- Allocation/posting status, source-system reference and source document hash.
- Partner export/API contract version and import provenance.

Only the administrator can confirm its authoritative allocation/posted state. An uploaded schedule or client-side assertion cannot set it to posted.

## 5. Reconciliation rules

A future implementation must be deterministic and explainable:

1. Validate each source independently before comparison.
2. Preserve the original source evidence and calculate a cryptographic source digest.
3. Enforce tenant, employer, scheme, currency and period scope before candidate matching.
4. Use exact, partner-defined references as the first matching key; amount, currency, period and member reference are corroborating constraints.
5. Treat ambiguous, duplicate, partial, late, overpaid, underpaid, unallocated and conflicting records as exceptions for authorized human review.
6. Do not use fuzzy matching to auto-approve or auto-post pension allocations.
7. Make tolerances explicit, scheme-configured, reviewed and versioned; default to zero tolerance.
8. Preserve manual decisions, maker-checker approvals, reasons and evidence references immutably.
9. Re-running an import or reconciliation must be idempotent by tenant + partner/source + source digest + external row/reference key.
10. Reports must distinguish `MATCHED_EVIDENCE` from `ADMINISTRATOR_CONFIRMED_ALLOCATION` and `BANK_SETTLED`.

Required exception classes include `NO_BANK_EVIDENCE`, `BANK_AMOUNT_MISMATCH`, `BANK_REFERENCE_MISMATCH`, `NO_ADMINISTRATOR_RECEIPT`, `UNALLOCATED_PENSION_RECEIPT`, `MEMBER_ALLOCATION_MISMATCH`, `PERIOD_MISMATCH`, `CURRENCY_MISMATCH`, `DUPLICATE_SOURCE`, `PARTIAL_ALLOCATION` and `SOURCE_STATUS_UNKNOWN`.

## 6. TITech architecture requirements before code integration

- Reuse the canonical institution/tenant context, consent, RBAC, audit, secure-document storage, BankConnect import and canonical reconciliation services.
- Do not add another bank connection, payment provider, ledger, transaction model or reconciliation authority.
- Do not import the legacy StatementProcessingService into an ESM service until its existing ESM/CommonJS boundary and runtime registration have been verified and corrected under tests.
- Do not convert external pension receipts or allocations into TITech FinancialTransaction records by default.
- No community member balance, loan balance, group wallet or internal cash position may be mutated by pension imports.
- Keep a partner-specific adapter behind a feature flag and use only synthetic fixtures until a partner contract and sandbox exist.
- Use least-privilege service credentials, rotation, signed webhooks (if provided), replay protection, bounded retries and redacted logs.
- Define data-controller/processor roles, purpose limitation, data minimization, cross-tenant consent, retention, deletion/hold policy, incident contacts and data-subject procedures before real member data is exchanged.

## 7. Acceptance gates before pilot

A pilot cannot begin until all applicable items have documented evidence:

- Written partner authorization and technical contract.
- Uganda-specific confirmation of system/interface ownership and data authority.
- Approved data-sharing and processing agreement, purpose and legal basis.
- Scheme/employer/member reference mapping and contribution-rule sign-off.
- Contract-versioned synthetic fixtures and schema validation.
- Replay/idempotency, duplicate, partial, mismatch, unknown-timeout and correction tests.
- Two-tenant isolation and action-level RBAC tests.
- Independent reviewer/maker-checker and complete audit-chain proof.
- Encrypted private evidence storage, malware scan and recovery evidence.
- Browser journey and accessible exception-resolution UX.
- Partner UAT/acceptance and signed operational runbook.
- Security, legal, privacy and appropriate regulatory review.

Until these are met, retain `DISCOVERY_ONLY` or the appropriate pending state and keep external connection flags disabled.
