# Agriculture Baseline Assessment — 30 November 2026

**Input source:** `titech-community-capital-main(4).zip`; archive has no Git metadata.  
**Product:** TITech Community Capital | **Organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Baseline findings

- Agriculture is an existing first-class module under `backend/modules/agriculture`, mounted at `/api/v1/agriculture` through the canonical Express route registry.
- The router uses existing authentication; the canonical route mount adds trusted tenant authorization; resource operations use `agriculture:read`, `agriculture:write`, `agriculture:verify`, `agriculture:manage`, and `agriculture:settle` permissions.
- Existing model/service scope includes Producer, Farm, Commodity, Buyer, ProductionCycle, OfftakeContract, Delivery and AgricultureSettlement.
- The service reuses canonical Group and Member records, tenant scope, audit service, FinancialTransaction, financial operation services, financial repository registry and outbox.
- The domain provides exact monetary allocation calculations and separate fixed-precision quantity handling. Existing tests verify deterministic cent-balanced allocation and quantity precision.
- Producer onboarding review, farm verification, buyer review, contract, delivery and settlement-record creation operations are present at the source/API layer.
- `confirmSettlement()` deliberately fails closed with HTTP 503 and `AGRICULTURE_PROVIDER_OUTCOME_UNVERIFIED` until a verified approved provider adapter/evidence exists.
- Before this increment the dashboard treated a bounded 50-record listing as the full count and derived “Online” from `navigator.onLine`; these were corrected.

## Classification

| Domain | Status |
|---|---|
| Entity models and domain rules | IMPLEMENTED BUT NOT DB/E2E VERIFIED |
| Canonical tenant/auth/RBAC route connection | SOURCE-VERIFIED; runtime not verified |
| Producer/farm/production/buyer/contract/delivery | PARTIAL workflow API foundation |
| Payment provider outcome/settlement confirmation | BLOCKED / FAIL-CLOSED |
| Canonical ledger integration | Source boundary imported; end-to-end posting not proven |
| Allocation arithmetic | UNIT-TESTED |
| Reconciliation and cash-flow reporting | PARTIAL / NOT E2E VERIFIED |
| Offline field synchronization | metadata exists; full Agriculture sync lifecycle not proven |
| Dashboard KPIs | SOURCE-REMEDIATED; runtime query not verified |
| Production approval | NOT APPROVED |

## Environment blockers

Runtime is Node 22.16.0/npm 10.9.2; repository requires Node >=24.15.0/npm >=11. Dependencies are not installed; Vite is not available; no live MongoDB/Redis or browser E2E was executed. Therefore no actual farmer, group, buyer, delivery, provider payment, ledger or reconciliation journey is claimed.
