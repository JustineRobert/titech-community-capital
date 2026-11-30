# Agriculture Architecture Map — Current Source Snapshot

```text
React Agriculture Dashboard
  └─ /api/v1/agriculture (frontend API client)
      └─ backend/routes/index.js
          ├─ authenticate
          ├─ canonical tenantAuthorization
          └─ agriculture.routes.js
              ├─ requirePermission(agriculture:read/write/verify/manage/settle)
              └─ agriculture.controller.js
                  ├─ resolveCanonicalTenantObjectId
                  └─ agriculture.service.js
                      ├─ Producer / Farm / Commodity / Buyer
                      ├─ ProductionCycle / OfftakeContract / Delivery
                      ├─ AgricultureSettlement
                      ├─ canonical Group / Member validation
                      ├─ canonical AuditLog writer
                      └─ canonical FinancialTransaction / operation / outbox boundary
```

## Business chain

`Tenant → canonical Group/Member → Producer → Farm → ProductionCycle → verified Buyer → OfftakeContract → Delivery → Settlement record → verified external provider outcome → canonical FinancialTransaction/Ledger → allocation/payment evidence → reconciliation`.

Only portions up to a pending settlement record have source/API operations in this inspection. `confirmSettlement()` is intentionally blocked. Do not interpret the diagram as completion proof.

## Current security boundary

The canonical API mount adds authentication and tenant authorization; each Agriculture route adds action-specific permission. Service reads/writes use tenant-scoped Mongoose queries. Group membership and capability are validated against existing `Group` records. Idempotent create operations use request keys and payload fingerprints. Operations that require Mongo transactions use `mongoose.startSession()`/`withTransaction()`; the local execution environment did not demonstrate replica-set behavior.
