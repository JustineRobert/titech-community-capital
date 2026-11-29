# Billing target architecture and 29 November implementation delta

## Domain separation

**Domain A — TITech SaaS business billing:** contractual amounts institutions owe TITech for platform subscriptions, approved licensing, usage and services.

**Domain B — institution/community financial operations:** member savings, contributions, loans, group funds, institutional wallets and community transactions.

SaaS billing must never mutate Domain B. Any eventual journal must use platform-owned account mappings through TITech's canonical financial core; no competing ledger is introduced.

## Current implementation boundaries

The source now contains plan, subscription, entitlement and invoice Mongoose schemas, repositories and services. These use injected canonical Mongoose models/connection and require session-bound transactions for multi-document mutations. Plan/subscription/invoice records preserve pricing/entitlement snapshots and append audit/state history. Invoice drafts require server-resolved financial source data; issuance requires an approved tax snapshot. Runtime feature controls default off.

These are **unregistered domain foundations**. The Express route registry has not been wired to them. Existing `/api/v1/billing` remains read-only. Existing dashboard routes remain read-only and are preserved.

## Intended eventual lifecycle (not yet operational)

```text
Approved billing account + contract
  -> published versioned plan and pricing
  -> tenant-scoped subscription + immutable entitlement snapshot
  -> trusted source-backed usage aggregation
  -> server-resolved invoice draft + approved tax policy
  -> invoice validation and controlled issuance
  -> payment request via canonical payment orchestration
  -> authenticated provider inquiry/callback
  -> verified payment outcome + settlement evidence
  -> bounded payment-to-invoice allocation
  -> canonical platform-owned financial posting (separately approved)
  -> reconciliation / exceptions / immutable audit
  -> dashboards, statements, receipts and reporting
```

Each arrow requires wiring and independent evidence. The current implementation provides foundations for plan/subscription/invoice draft/issuance rules and leaves payment allocation, provider settlement, collections, refunds and accounting posting incomplete.

## Compatibility constraints

- Keep one Express application, one auth/tenant authority, one database connection and the existing JWT + HttpOnly refresh-cookie mechanism.
- Derive tenant/account scope from trusted authenticated server context.
- Keep use of MongoDB sessions explicit; no partial-write fallback when transaction support is absent.
- Use integer minor units for authoritative money arithmetic; legacy decimal display projections are not authority.
- Do not create V2 app/auth/ledger/payment engines or a parallel general ledger.
- Preserve nine official colours, circular logo and current light/dark semantic theme tokens.
