# RBAC remediation — 5 December 2026

## Reassessment

The former 11-gap source gate was brittle and expected obsolete literal symbols. Several expected behaviors were already present under the canonical source architecture: persisted user lookup in `resolveAuthoritativeIdentity`, permission derivation through `getPermissionsForRoles`, role alias normalization in `backend/security/rbacPolicy.js`, versioned-session validation, membership methods on `Group`, role-assignment decisions in `canAssignUserRole`, and permission guards on the canonical RBAC route.

The rewritten `scripts/titech-rbac-gate.mjs` names 11 actual control contracts and passes 11/11 plus three guardrails. This is still a dependency-free source gate, not evidence of live behavior.

## Actual implementation change

`backend/services/rbacService.js` now wraps privileged role and membership changes in `withRbacTransaction`. The transaction includes the user/group mutation, session/security-version increment, refresh-token revocation, dependent group-admin demotion and `AuditLog.appendTenant(..., { session })`. If the central audit append fails, the transaction aborts. Transactional operation fails closed on MongoDB deployments that do not support transactions.

`backend/middleware/auth.js` optional authentication now resolves the persisted identity and validates security/session token versions. Invalid optional credentials are treated as anonymous; they no longer preserve stale JWT roles/permissions.

## Remaining proof

Run `backend/tests/integration/groups.journey.test.js` and dedicated role-change/audit-failure/concurrency tests on an isolated MongoDB replica set under Node >=24.15/npm >=11. Confirm transaction rollback leaves no partial role/membership update, audit record or refresh-token revocation. Also test authenticated API permissions and cross-tenant denials through the mounted route registry.
