# Agriculture API Integration Matrix

Prefix: `/api/v1/agriculture` (mounted with authentication and tenant authorization in `backend/routes/index.js`).

| Method/path | Permission | Purpose | Verification status |
|---|---|---|---|
| `GET /health` | Authenticated router | Module status response | Source only; reports module state, not DB/provider readiness |
| `GET /:resource` | `agriculture:read` | Tenant-scoped bounded resource listing with total after this increment | Source contract tested; Mongo runtime not tested |
| `GET /producers/:producerId/financial-history` | `agriculture:read` | Producer transaction history projection | Source inspected; DB not tested |
| `POST /producers` | `agriculture:write` | Idempotent producer creation | Source inspected; DB not tested |
| `POST /producers/:id/submit` | `agriculture:write` | Submit onboarding | Source inspected |
| `POST /producers/:id/resubmit` | `agriculture:write` | Resubmit corrected onboarding | Source inspected |
| `POST /producers/:id/review` | `agriculture:verify` | Producer verification/review | Source inspected |
| `POST /farms` | `agriculture:write` | Farm creation | Source inspected |
| `POST /farms/:id/verify` | `agriculture:verify` | Farm verification | Source inspected |
| `POST /commodities` | `agriculture:manage` | Commodity configuration | Source inspected |
| `POST /production-cycles` | `agriculture:write` | Production cycle creation | Source inspected |
| `POST /production-cycles/:id/activities` | `agriculture:write` | Record production activity | Source inspected |
| `POST /buyers` | `agriculture:write` | Buyer creation | Source inspected |
| `POST /buyers/:id/review` | `agriculture:verify` | Buyer compliance/verification review | Source inspected |
| `POST /offtake-contracts` | `agriculture:write` | Contract creation | Source inspected |
| `POST /deliveries` | `agriculture:write` | Delivery creation | Source inspected |
| `POST /deliveries/:id/verify` | `agriculture:verify` | Delivery verification/contract fulfillment update | Source inspected; DB concurrency not tested |
| `POST /settlements` | `agriculture:settle` | Pending settlement record and allocation snapshot | Source inspected; live DB not tested |
| `POST /settlements/:id/confirm` | `agriculture:settle` + idempotency | Settlement confirmation | Intentionally fail-closed pending approved provider outcome/evidence |

Create operations read `Idempotency-Key` or `X-Idempotency-Key` and response exposes replay state where implemented. The controller derives tenant ID from canonical request context, not the request body.
