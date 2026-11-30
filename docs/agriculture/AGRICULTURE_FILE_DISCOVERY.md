# Agriculture File Discovery — 30 November 2026

## Canonical implementation files inspected

| Path | Responsibility |
|---|---|
| `backend/modules/agriculture/routes/agriculture.routes.js` | HTTP endpoints, action permissions, idempotency for settlement confirmation |
| `backend/modules/agriculture/controllers/agriculture.controller.js` | Request context, tenant resolution, domain service delegation and safe response envelope |
| `backend/modules/agriculture/services/agriculture.service.js` | Tenant-bound lifecycle, persistence, transaction/audit, listing and financial boundary |
| `backend/modules/agriculture/domain/agriculture.domain.js` | Exact money/quantity, allocation rules, state/validation policies |
| `backend/modules/agriculture/models/Producer.js` | Producer aggregate |
| `backend/modules/agriculture/models/Farm.js` | Farm aggregate |
| `backend/modules/agriculture/models/Commodity.js` | Commodity catalogue |
| `backend/modules/agriculture/models/Buyer.js` | Buyer aggregate |
| `backend/modules/agriculture/models/ProductionCycle.js` | Production-cycle records |
| `backend/modules/agriculture/models/OfftakeContract.js` | Contract and quantity state |
| `backend/modules/agriculture/models/Delivery.js` | Delivery and verification records |
| `backend/modules/agriculture/models/AgricultureSettlement.js` | Settlement instruction/obligation evidence state |
| `frontend/src/pages/agriculture/AgricultureDashboard.jsx` | Agriculture landing/dashboard |
| `frontend/src/pages/agriculture/AgricultureDashboard.css` | Dashboard presentation |
| `backend/routes/index.js` | Canonical `/api/v1/agriculture` mount and tenant middleware |
| `backend/middleware/platformPermissions.js` | Agriculture permission vocabulary and role mapping |
| `backend/models/Group.js`, `backend/models/Member.js` | Canonical group/member authorities reused by Agriculture |
| `backend/models/FinancialTransaction.js` and financial services | Canonical financial posting boundary |
| `backend/modules/audit/audit.service.js` | Canonical audit writer |

## 30 November change delta

Modified: `backend/modules/agriculture/controllers/agriculture.controller.js`, `backend/modules/agriculture/services/agriculture.service.js`, `frontend/src/pages/agriculture/AgricultureDashboard.jsx`, `frontend/src/pages/agriculture/AgricultureDashboard.css`, `scripts/tests/agriculture-dashboard-contract.test.mjs` (new), and root `package.json` CI registration.

No Agriculture Mongoose schema or index was changed. No migration or live database write was performed.
