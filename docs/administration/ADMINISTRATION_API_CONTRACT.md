# Administration API Contract — Source-Verified Snapshot

Base routes below come from the canonical `backend/routes/index.js` and imported router modules. No new admin API was invented in this increment.

## Platform dashboard and activity

- `GET /api/admin/stats` — authenticated Platform Admin; returns `totalUsers`, `activeUsers`, `totalGroups`, `activeGroups`, `activeLoans`, `pendingApprovals: null`, `totalSavings: null`, `generatedAt`, and explicit unavailable reasons for unconfigured canonical sources.
- `GET /api/admin/activity?page=&limit=` — authenticated Platform Admin; reads paginated `AuditLog`, bounded to 100 rows per page. This is not a full filterable audit search API.
- `GET /api/admin/` and `/api/admin/members` — legacy read projection over `User`, not a canonical `Member` lifecycle API.
- `GET /api/admin/dashboard` and `/api/admin/reports/dashboard` — limited overview counters; financial fields remain null/unavailable.
- `GET /api/admin/export/:format` — export of the current limited dashboard report (`csv`, `excel`, `pdf`); do not interpret as a comprehensive member/financial export.

## RBAC

`backend/routes/rbac.js` mounts at both `/api/rbac` and `/api/v1/rbac`; all requests use existing authentication.

- `GET /policy`
- `GET /me`
- `GET /users`
- `PATCH /users/:userId/role` with `{ role, groupId? }`
- `PATCH /users/:userId/disable`
- `POST /tenants` with validated tenant identity and optional owner user ID
- `PATCH /groups/:groupId/members/:memberUserId` with action `approve|reject|suspend|reinstate|remove|role`

The user list is a current read surface (up to 1,000 users), not a paginated enterprise directory. The role mutation calls the canonical RBAC service and revokes existing refresh tokens/advances identity versions. Disable similarly marks the user disabled/inactive, advances versions, revokes refresh tokens and appends tenant audit when a tenant exists.

## Existing connected product domains

- `/api/v1/agriculture` — authenticated, tenant-authorized and action-permission checked.
- `/api/v1/participant-onboarding` — identity/onboarding module.
- `/api/v1/refugee-partners` — refugee-serving partner module.
- `/api/v1/insurance` — insurer/product/claim-related module (feature/authorization gates still apply).
- `/api/v1/consents` — canonical consent routes.
- `/api/v1/billing` — read-only billing surface in this snapshot.

## Known gaps

No centralized administration create/invite/profile-update/reinstate/close API or general institution/group lifecycle API was proven through the canonical admin router. Large legacy admin controllers/router files exist but are not mounted by the inspected canonical route registry. Do not call unsupported routes from the UI.
