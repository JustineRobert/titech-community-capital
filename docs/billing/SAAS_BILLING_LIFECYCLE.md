# SaaS Billing Lifecycle — implemented rules and outstanding lifecycle

## Plans

Plan versions are immutable commercial snapshots after creation; draft creation requires explicit `planManagementEnabled`. A plan is activated only from DRAFT and only by an actor different from its maker. Price is stored as currency minor-unit string. No default TITech tariff is supplied by code.

## Subscription

Creation requires active approved plan version, server-derived tenant and billing-account context, an idempotency key and a MongoDB transaction session. Entitlement and pricing snapshots are stored with the subscription. Allowed status transitions are:

- `PENDING -> TRIALING | ACTIVE | CANCELLED`
- `TRIALING -> ACTIVE | PAST_DUE | CANCELLED | EXPIRED`
- `ACTIVE -> PAST_DUE | SUSPENDED | CANCELLED`
- `PAST_DUE -> ACTIVE | SUSPENDED | CANCELLED`
- `SUSPENDED -> ACTIVE | CANCELLED | EXPIRED`
- `CANCELLED` and `EXPIRED` are terminal.

A period-end cancellation request records the schedule without immediately changing ACTIVE status. Renewal, proration, entitlements enforcement, grace policy and scheduled jobs are not wired.

## Invoice

Drafting requires a server-side source resolver to supply validated billable lines, approved pricing snapshot, billing period and due date. Browser-provided totals/line items are ignored. Tax remains PENDING_REVIEW unless a configured tax resolver returns an approved snapshot. Issuance is refused unless the tax snapshot is APPROVED and references a policy. Draft hash and generation/idempotency keys support replay/duplicate protection. Invoice financial values are immutable; issue is a guarded DRAFT -> OPEN update with allocated unique invoice number and snapshot hash.

No production invoice has been issued by this change; no PDF, delivery or receipt path is included.

## Payments, allocation, settlement, refunds and collections

These stages remain NOT IMPLEMENTED as an integrated SaaS workflow. Existing canonical payment, provider, ledger and reconciliation components must be reused via reviewed interfaces; do not equate payment acceptance with settlement or initiate real collections. These lifecycles require new service/API/DB/E2E work and separate flags/approval.
