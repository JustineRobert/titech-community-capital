# Administration Security Assessment — 30 November 2026

## Positive source controls observed

- Canonical admin dashboard router applies `authenticate` and `requireRole('platform_admin')`.
- RBAC API applies authentication and named permission checks for user listing, role assignment, disable, tenant creation and group membership transitions.
- Role assignment delegates to `assignUserRole`/`canAssignUserRole`, advances account security/session versions and revokes active refresh tokens.
- User disable marks the account inactive/disabled, advances security/session versions, revokes refresh tokens and records a tenant audit event when tenant-scoped.
- Existing authentication middleware reads persisted security/session versions when validating identity.
- Agriculture router applies authentication, trusted tenant authorization at canonical mount and action permissions; service queries scope entities by tenant.
- Official theme, organization, contact, financial-static, RBAC and source syntax gates pass.

## Confirmed gaps / risks

- The frontend `ManageUsers.jsx` component contains legacy PUT update and DELETE actions against `/api/admin/users/:id`; corresponding mutation routes were not found in the mounted canonical registry. The component is not registered in the active router tree.
- `adminManagement.controller.js`, `adminManagement.service.js`, `admin.routes.js` and `v1-production-routes.js` are not mounted from the canonical route registry inspected. A file's existence does not make an endpoint available.
- `AccessGovernance.jsx` provides a role selector but there is no universal maker-checker approval queue for privileged role changes.
- `listUsers` has a 1,000-row cap but does not provide server pagination/search in the inspected controller.
- `/api/admin/activity` is a recent activity page, not a filterable audit investigations/export surface.
- The `/api/admin/stats` implementation is a platform-wide aggregate for Platform Admin; it does not provide the full KPIs in the master brief. Savings and pending approvals are deliberately unavailable, not zero.
- Agriculture settlement confirmation is fail-closed with `AGRICULTURE_PROVIDER_OUTCOME_UNVERIFIED` until an approved provider adapter and settlement evidence exist.

## Not executed

No live attacker session, IDOR test, CSRF browser test, XSS/NoSQL fuzzing, brute-force test, MongoDB transaction/concurrency test, refresh-cookie replay, external penetration test, or multi-tenant browser E2E was run. Missing runtime/dependencies prevent production-level claims.

## Required next security work

1. Repair/remove stale unsupported ManageUsers mutation controls before exposing the page.
2. Add paginated tenant-safe directory query and create/invite/reinstate/closure workflows with allowlists.
3. Implement independent approval, scope, expiry and audit rules for high-impact privilege transitions.
4. Add cross-tenant adversarial API and browser tests with distinct tenants.
5. verify session invalidation through actual login/refresh/access-token flows.
6. Review personal-data export, audit access, document access, and retention with qualified compliance counsel.

**Assessment:** source controls present; administration security is not independently verified or production-complete.
