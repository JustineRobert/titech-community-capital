# SaaS billing gap analysis — 29 November 2026

## Executive finding

The reported 22 empty files in `backend/commercial/` have now been populated with domain-level foundations and a dedicated regression suite. This closes the zero-byte source-file finding but does **not** close the complete SaaS billing lifecycle. The new services are not registered in the Express application and no write routes connect them to the existing three dashboards. Production release remains NOT READY.

## Closed in this increment

1. Canonical commercial models now exist for versioned plans, subscriptions, entitlements, invoices and invoice items, alongside the commercial revenue-entry/settlement support models.
2. A repository boundary accepts the existing Mongoose model registry/connection rather than opening another connection.
3. Plan pricing is recorded in currency minor units and plan activation requires a distinct maker/checker.
4. Subscription create/transition operations use authenticated tenant context, idempotency keys, immutable price/entitlement snapshots and explicit permitted state transitions.
5. Invoice draft creation requires server-resolved pricing and period data; request-body financial totals/line items are not used as authority. Issue is gated by an approved tax policy and stores an immutable snapshot hash.
6. The runtime capability defaults keep lifecycle and issuance capabilities disabled; live provider collection, settlement processing, refunds, automated collections and billing-ledger posting remain blocked by `productionApproved=false`.
7. A read-only migration evidence verifier was implemented; unit contracts distinguish an empty source migration from evidence of migrated customer billing data.
8. Historical empty test placeholder paths are excluded from Jest discovery and remain visibly NOT IMPLEMENTED rather than being counted as tests.
9. The three existing dashboards, current GET-only billing API, official brand/theme contract and public landing page have been preserved.

## Additional blocker discovered in legacy payment code

The repository also contains `backend/commercial/services/billing/billingPayment.service.js` and `backend/commercial/models/billingPayment.model.js`, but both use CommonJS `require`/`module.exports` syntax while `backend/package.json` declares `"type": "module"`. A direct native-ESM import test of the service fails with `ReferenceError: require is not defined in ES module scope`. The repository scan found no direct source imports of either file. These modules are therefore dormant/incompatible rather than a verified canonical SaaS payment integration. Do not claim the payment layer is operational or wire it into the new services until its module format, dependencies, data contracts and financial-core integration have been remediated and tested.

## Remaining P0 gaps

- Register and inject the billing models/services from the canonical application composition root.
- Provide an approved billing-account authority and trusted account-to-tenant resolution.
- Add route/controller/validation/RBAC contracts for plans, subscriptions and invoice drafts/issuance.
- Supply and review an approved commercial plan catalogue; no prices are invented in this pass.
- Implement an approved period/usage source resolver and a tax policy resolver; current invoice creation fails closed without them.
- Run real MongoDB replica-set/transaction/index/migration checks and cross-tenant attack tests.
- Complete payment-attempt/provider verification, settlement evidence, payment allocation, reversal and reconciliation against canonical payment/financial-core services.
- Prove SaaS billing isolation from member savings, group contributions, institutional wallet, loans and community ledgers with database-backed regression tests.

## Remaining P1/P2 gaps

- Actual write-enabled UX in the three existing dashboards, preserving their route-specific purpose and shared source.
- Invoice PDF/document generation, receipt issuance, approved notification delivery and credit/debit notes.
- Refund workflow with distinct requester/approver, provider execution verification and original collected-amount cap.
- Collections cases, reminder suppression, dispute handling, grace periods, approved retries and non-destructive suspension/reactivation.
- Revenue/receivable analytics with approved MRR/ARR and accounting-recognition definitions, currency-specific aggregation and no unsupported cross-currency totals.
- Usage meters sourced from trusted platform events, recurring renewal jobs, bounded retry and outbox monitoring.
- Real browser E2E across the three workspaces and complete institutional billing journeys.
- External legal, tax, accounting, payment-provider and operations approvals.

## Release recommendation

Keep the existing dashboards and API in read-only mode. Treat the new services as unregistered implementation foundations until model registry, Express wiring, server-side resolvers, DB integration and real E2E are proven. Do not turn on live collection, settlement, refunds, automated dunning or ledger posting. `productionApproved=false` remains mandatory.

Additional zero-byte billing/payment-adjacent review: `ADDITIONAL_ZERO_BYTE_REVIEW.md` and `../evidence/2026-11-29-saas-billing-remediation/ADDITIONAL_ZERO_BYTE_INVENTORY.csv`. The input archive had 232 zero-byte files overall; the latest working tree has 206. This increment populated 26 empty paths (22 target commercial sources plus four adjacent docs/verification entries); 78 additional billing/payment-name matches remain empty and separately classified.
