# Parish Revolving Fund (PRF) Workflow

## Present implementation

The current application record supports a PDM `PRF_FINANCING_REQUEST`, applicant type (household or enterprise group), verified organisation reference for enterprise-group applications, requested UGX amount in positive integer minor units, purpose, business-plan/evidence references and copied programme policy reference/version.

Workflow: draft → submitted → reviewer decision (approved-awaiting-funding or rejected) → funding-request reference recorded. The reviewer must be different from the creator and must attest to eligibility evidence, governance evidence and completion of financial assessment. Approved amount cannot exceed requested amount. Rejection requires a reason.

## Explicit boundary

The funding-request step is a tracking reference, not an allocation, receipt, cash balance, payment instruction or settlement. There is no PRF account mapping, source-fund ledger, payment disbursement or repayment posting in this module.

## Required before financial E2E

Verify the current PRF policy and authority; model the government/financial-institution fund source separately from savings and donor funds; approve a canonical institutional account mapping; integrate the existing TITech maker-checker/payment/ledger/reconciliation architecture; establish transaction idempotency, provider UNKNOWN handling and audited reversals; then test in a transaction-capable sandbox. No direct ledger write may be added here.
