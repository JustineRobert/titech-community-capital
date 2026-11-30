# Agriculture Financial Integrity Report — 30 November 2026

## Verified in source/tests

- Monetary domain operations use explicit exact-money helpers and allocation tests prove cent-balanced deterministic allocation.
- Agriculture quantities use a distinct six-decimal exact representation with precision rejection tests.
- Contract delivery verification computes quantity projections and rejects over-fulfillment before updating contract and delivery status within the service transaction boundary.
- Settlement creation requires a verified unsettled delivery, verified producer, and a configured source account reference; allocation calculation is persisted with a pending payment state and unmatched reconciliation status.
- Settlement confirmation remains blocked until an approved provider adapter verifies the outcome and settlement evidence.

## Not proven

No actual provider outcome, bank/mobile money settlement, FinancialTransaction posting, double-entry journal, producer payout, receipt, outbox delivery or reconciliation match was executed. The current service imports canonical finance boundaries but imports alone are not proof of the complete end-to-end financial flow. Never count pending delivery value or a created settlement as cash/bank balance or paid-to-producer amount.

**Control rule:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.
