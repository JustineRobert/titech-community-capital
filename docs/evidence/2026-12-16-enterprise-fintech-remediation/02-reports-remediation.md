# 02 — Reports remediation

## Confirmed source defects

1. The active `GET /api/reports/dashboard` path was mounted through `backend/routes/platformDashboard.js`, whose router-level middleware was platform-admin-only. A normal authenticated tenant user therefore encountered an authorization boundary inconsistent with the tenant Reports UI.
2. The legacy `/dashboard` report response counted global Users/Groups and returned transaction/savings values as `null`; it did not implement the requested compliance/portfolio tenant report contract.
3. The existing `adminReports.service.js` used CommonJS `require`/`module.exports` inside a backend package declared with `"type": "module"` while importing ESM Mongoose models. A source-level module-format failure was confirmed.
4. The executive aggregation path called `aggregateFraudSummary` and `aggregateComplianceSummary`, but no method definitions existed. Consequently the portfolio alias could not complete as intended.
5. `portfolio` was accepted in the frontend but not part of the service's canonical report enum. The report types lacked an explicit alias mapping.
6. The Reports frontend coerced missing/unsupported metrics to zero in its default values and normalizers. That could make unavailable data look like a genuine zero.
7. Legacy exports returned global User/Group counts rather than the tenant report result, and PDF/XLSX options did not invoke the canonical tenant reporting service.

## Changes applied

- Added `backend/security/reportPolicy.js` with a strict report allowlist, `portfolio -> executive` mapping, granular permission mapping, trusted tenant scope extraction from the resolved Tenant document and strict `YYYY-MM-DD` date validation with a ten-year upper limit.
- Added `backend/routes/reportsDashboard.routes.js` and mounted it before the legacy platform-admin router. Dashboard and export reads use the authenticated user, tenant middleware and per-report RBAC. Query limits are bounded at 5,000.
- Added tenant-scoped CSV/JSON export via the canonical service. The Reports UI now offers CSV only; old global-count PDF/XLSX options were removed rather than presenting invalid downloads. The API supports CSV/JSON; unsupported format requests return a controlled 400.
- Added report permissions to `backend/security/rbacPolicy.js`. Tenant administrators receive report permissions; finance officers receive portfolio/transaction/loan/savings/contribution permissions; finance auditors receive the report set. Server middleware remains authoritative.
- Converted `backend/services/admin/adminReports.service.js` to ESM imports/exports so it matches the backend's declared module mode.
- Implemented the missing fraud/compliance executive aggregates using existing `FraudLog`, `ComplianceLog` and `Member` models. The ObjectId/string tenant filter follows the inspected schemas: `Member`, `Transaction`, `Contribution`, `Savings` and `AuditLog` use ObjectId tenant ownership; `Loan`, `FraudLog` and `ComplianceLog` use string tenant keys.
- Updated `frontend/src/pages/Reports.jsx` so missing metrics remain `—`, stale responses cannot overwrite newer filter results and unavailable compliance/overdue/active-member counts are not described as zero.

## API contracts now present in source

- `GET /api/reports/dashboard?reportType=compliance`
- `GET /api/reports/dashboard?reportType=portfolio`
- `GET /api/reports/export/csv?reportType=<allowed-type>`
- `GET /api/reports/export/json?reportType=<allowed-type>`

These are source-level contracts only; no live authenticated API request was possible in the provided environment. The request's tenant comes from tenant middleware, not a client-supplied query/body tenant identifier.

## Deliberate limitations

- Platform administrators are also required to have a valid server-resolved tenant scope for this endpoint. No unbounded cross-tenant export is introduced.
- PDF/XLSX exports remain unavailable from the tenant Reports interface pending a canonical export implementation.
- Historical point-in-time member/savings/loan balances, real-time query performance and exact report correctness require MongoDB-backed integration tests and representative tenant fixtures. They were not asserted from HTTP/source status alone.
- Legacy administrative/export routes remain behind their existing platform-admin boundary; they were not globally loosened.
