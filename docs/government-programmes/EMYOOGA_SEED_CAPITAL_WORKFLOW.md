# Emyooga Seed-Capital Workflow

## Present implementation

An Emyooga `SEED_CAPITAL_REQUEST` can be drafted by a verified Emyooga association or SACCO; the associated organisation must be in the same tenant/programme and have internal VERIFIED status. It records a positive integer-minor UGX request, business purpose, business-plan/evidence references and policy version. A different authorized reviewer can approve/reject with required attestations. A separate actor may record the external funding-request reference after internal approval.

## Not represented as complete

District recommendation, Microfinance Support Centre review, government funding request/confirmation, actual disbursement, association receipt, seed-capital account, utilization, member loan origination, repayments and recovery are not fully implemented.

A funding-request reference does not mean funding has been approved, disbursed, received or reconciled. The existing module records `financialPosting: NONE` and `fundingReceipt: NOT_ESTABLISHED` in audit evidence.

Before financial rollout, secure current Emyooga guidance, institution-specific authorization, funding source proof, approved account mapping, bank/payment contract and reconciliation evidence.
