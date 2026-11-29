# SaaS Billing Architecture — TITech Community Capital

## Purpose

This domain records what an institution owes TITech for approved platform subscriptions and services. It is distinct from member deposits, SACCO/group savings, loans, institutional wallets, community contributions and third-party payment processing.

## Implemented source boundaries

- Plan Mongoose schema and versioned maker/checker service.
- Subscription schema/service with tenant scoping, plan/pricing/entitlement snapshots, idempotency and explicit state transitions.
- Invoice and invoice-item schemas with integer minor-unit fields, immutable pricing/tax snapshots, draft hash, generation idempotency and guarded issuance.
- Repository over injected Mongoose models and the established connection; no new connection authority.
- Billing runtime/cutover flags that default off and preserve production approval false.
- Read-only billing projection and three pre-existing read-only role workspaces remain as before.

The new domain services are not yet injected into the Express composition root or exposed through billing write routes. This is a source foundation, not an operational end-to-end billing product.

## Data consistency

Multi-document writes require an active MongoDB transaction session. Unique indexes cover plan code/version, tenant subscription idempotency, invoice number, tenant idempotency, invoice generation and invoice period. The migration evidence verifier is read-only; it does not create or repair database state.

## Financial boundaries

Money authority uses integer minor-unit strings and explicit ISO currency. No browser-supplied line item or amount is authoritative. Invoice draft resolver and tax policy resolver are injected server-side authorities and currently must be configured before use. Production ledger posting remains disabled and must delegate to the existing financial-core service after account mapping, accounting review and independent approval.

## Not included / not claimed

No SaaS payment attempt workflow, provider callback route, payment allocation, settlement-to-invoice process, refund, credit note, dunning job, invoice PDF, receipt, customer notification, MRR/ARR authority or accounting recognition policy is complete in this increment.

## Legacy payment integration warning

The existing billing payment model/service under `backend/commercial/` use CommonJS syntax in `.js` files even though the backend package is native ESM; direct ESM import of the service fails, and the repository scan found no runtime source imports. The new domain foundation deliberately does not depend on these dormant modules. Normalize their module format and reconcile their data contract with the new invoice schema only in a separate reviewed step with integration tests.
