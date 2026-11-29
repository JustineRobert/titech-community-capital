# Commercial billing consolidation — source-state note (29 November 2026)

The canonical SaaS billing source foundation is under `backend/commercial/` and the implementation inventory is `../../docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md`.

The 22 production-source files that were zero bytes in the 29 November input archive have now been populated. This does not mean a live migration has run or that the subscription/payment lifecycle is mounted. The current HTTP billing surface remains GET-only at `/api/v1/billing`; the plan, subscription and invoice services are not registered in the Express application.

The existing migration script and `backend/scripts/commercial/verifySaasBillingMigration.js` are separate: run migration only under an approved maintenance procedure, then run the verifier with an explicitly supplied intended database URI and a supported Node runtime. The verifier is read-only and never creates collections, indexes or migration records. `COMPLETED_NO_SOURCE_DATA` proves an empty source migration only, not the existence of customer billing records.

No live provider collection, refund, automated collections or production billing-ledger posting is enabled. Preserve the financial separation between TITech SaaS receivables and member/group/community financial records. See `../../docs/billing/SAAS_BILLING_FINANCIAL_CONTROLS.md` and the dated evidence under `../../docs/evidence/2026-11-29-saas-billing-remediation/`.
