# Administration RBAC Permission Matrix — Current Canonical Policy

The backend canonical role vocabulary inspected in `backend/security/rbacPolicy.js` is: `platform_admin`, `tenant_admin`, `payroll_officer`, `payroll_auditor`, `finance_officer`, `finance_auditor`, `group_admin`, `member`, and `guest`. The names `Platform Support`, `Platform Operations`, `Institution Staff`, `Group Treasurer`, and distinct Compliance/Audit roles requested in the target brief are not all separate canonical roles in this snapshot; do not create aliases that silently grant privilege.

| Canonical role | Scope / source-level intent | Administration permission boundary |
|---|---|---|
| Platform Admin | Platform-wide role in canonical policy | Platform dashboard/statistics/activity and global capabilities governed by explicit permission map; still subject to operation-specific controls |
| Tenant Admin | Active tenant | Tenant users/tenant settings and tenant-scoped management; no other tenant access |
| Finance Officer | Financial duties | Finance permissions granted by canonical role map; no global tenant or role administration by implication |
| Finance Auditor | Read/audit financial scope | Read-only/audit-oriented finance permissions; no write authority by default |
| Payroll Officer | Payroll execution scope | Payroll batch/operations permissions as mapped; not a platform superuser |
| Payroll Auditor | Payroll audit scope | Read/audit permissions; no payroll approval/execution by implication |
| Group Admin | Authorized group | Group membership and group operations only within the group and tenant relationship validated by services |
| Member | Own member/account capabilities | Own permitted views/actions only |
| Guest | Limited public/guest access | No administrative authority |

## Current registered admin endpoints

| Endpoint | Backend authorization | Notes |
|---|---|---|
| `GET /api/admin/stats` | `authenticate` + `requireRole('platform_admin')` | Counts users/groups/active loans; savings and centralized approvals explicitly unavailable (`null`) |
| `GET /api/admin/activity` | `authenticate` + `requireRole('platform_admin')` | Reads append-oriented audit source; page/limit bounded |
| `GET /api/rbac/policy` | `authenticate` + `ROLE_VIEW` | Returns current policy view |
| `GET /api/rbac/me` | `authenticate` | Effective caller context |
| `GET /api/rbac/users` | `authenticate` + `USER_VIEW` | Global only for platform admin; otherwise actor tenant filter; current controller caps at 1,000 |
| `PATCH /api/rbac/users/:userId/role` | `authenticate` + `ROLE_ASSIGN` | Canonical assignment service; updates security/session versions and revokes refresh tokens |
| `PATCH /api/rbac/users/:userId/disable` | `authenticate` + `USER_DISABLE` | Disables account, advances security/session versions, revokes refresh tokens and writes audit where tenant scoped |
| `POST /api/rbac/tenants` | `authenticate` + `TENANT_CREATE`, plus platform-admin check | Creates tenant; does not complete institution onboarding/verification by itself |
| `PATCH /api/rbac/groups/:groupId/members/:memberUserId` | `authenticate` + `GROUP_MANAGE_MEMBERS` | Supported action list: approve/reject/suspend/reinstate/remove/role |

## Required separation-of-duties design (not yet a universal implementation)

- Role assignment that elevates to platform-wide or tenant-administrator privilege should create a pending approval request where policy requires an independent checker.
- Requester and approver must be distinct identities.
- Platform Support and Operations should be capability-specific roles only after a permission review; never alias them to `platform_admin`.
- Tenant and group context must always be server-derived or checked against the authenticated principal; client-supplied tenant IDs are not authoritative.
- Emergency access must have a reason, narrow scope, expiry, elevated monitoring and post-event review. A universal emergency-access API is not established in this increment.

## Risk statement

A role picker in the UI is not an authorization system. The backend must continue to enforce `requirePermission`, canonical `canAssignUserRole`, tenant boundaries and session revocation. Maker-checker, approval history and broad permission-review workflows remain incomplete.
