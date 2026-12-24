# Financial golden path — reference and acceptance contract

The supplied flow diagram is stored as `financial-golden-path-reference.webp`.

## Diagram flow

1. Institution approved.
2. Group and members onboarded.
3. Member consent captured.
4. Contribution instruction created.
5. Provider request / MTN sandbox.
6. Provider result independently verified?
7. If **No or timeout**: retain `UNKNOWN` and provide a safe idempotent retry/reconciliation path. Do not post a journal, update balance, issue a success receipt or label the payment failed merely because a request timed out.
8. If **Yes**: record settlement evidence.
9. Create the canonical financial transaction.
10. Post a balanced double-entry journal.
11. Update the balance and issue a receipt from authoritative records.
12. Reconcile the provider statement.
13. Retain the audit trail and generate reports.

## Conditions before the “Yes” branch

“Provider result verified” must mean independently attributable provider status/settlement evidence, not merely a successful HTTP request, provider request acceptance, an unverified callback body or a UI success response. The provider reference, amount, currency, merchant/tenant mapping, transaction idempotency key and event/callback authenticity must be validated and durably recorded. Delayed or conflicting evidence must be reconciled rather than guessed.

## Mandatory controls

- Integer UGX minor units; no floating-point monetary arithmetic.
- One canonical payment/event and financial transaction authority.
- Idempotency on payment instructions and ledger posting.
- Authenticated callbacks and replay/duplicate protection.
- Provider acceptance is not settlement.
- Timeout/ambiguous result remains `UNKNOWN` until independently resolved.
- Settlement evidence is persisted before financial finality.
- Missing group account mapping fails closed with `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED`.
- One journal per canonical posting; debit total equals credit total.
- Corrections use auditable reversals, not destructive edits.
- Receipt and balances are derived from the canonical ledger/account service.
- Statement reconciliation records matched, unmatched, duplicate, delayed and exception events, with authorized resolution history.
- SaaS subscription billing remains separate from member/group funds.

## Current proof status

The enterprise master-gate run generated `reports/evidence/golden-money-path-proof.json`. Its dependency-free reference harness reports PASS for provider-timeout recovery/reversal, idempotency, duplicate-callback safety, restart recovery, balanced journals, tenant isolation, offline replay idempotency, reconciliation mismatch hold and audit completeness. The same artifact explicitly records `realProviderCalls: 0` and `realFundsMoved: false` for its simulator-only loan/payment journey, and states that it does not contact MTN/Airtel/banks, Redis or MongoDB. This is useful reference-harness evidence, not external provider or database-backed settlement proof.

- Static financial gate: **PASS**, 12 canonical financial source files checked.
- Existing financial service/import contracts: canonical financial surface passes static import review.
- DB-backed contribution through settlement through balanced journal and statement reconciliation: **NOT RUN / NOT PROVEN** in this execution.
- MTN sandbox/UAT and provider statement evidence: **BLOCKED / NOT PROVIDED** in this execution.
- The reference image and this acceptance contract do not themselves constitute a completed financial transaction or production settlement.

## Minimum repeatable E2E acceptance

Run in an isolated tenant with a configured group financial account, test institution/member/consent records, provider sandbox and MongoDB replica-set/Redis test infrastructure. Verify: success, duplicate request, duplicate callback, invalid callback, timeout, delayed confirmation, wrong amount/reference, missing account, concurrent requests, failed journal write, retry, reversal and provider-statement mismatch. Assert persisted provider evidence, exactly one canonical financial transaction, a balanced journal, correct balance/receipt, consistent dashboards and complete audit/reconciliation history.
