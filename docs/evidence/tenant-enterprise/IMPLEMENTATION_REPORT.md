# Tenant gateway and invitation integration — implementation report

**Date:** 2026-11-30  
**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD  
**Tagline:** Community Finance. Stronger Together.  
**Classification:** IMPLEMENTED BUT NOT END-TO-END VERIFIED

## Changes implemented

### 1. Authenticated tenant context

`backend/controllers/authController.js` now includes `tenantId` in the authenticated profile response and the profile-update response. The value is serialized from the server-loaded user record (`user.tenantId`) or returned as `null`. It is not accepted from query parameters or request-body claims. This closes the contract gap with `frontend/src/context/AuthContext.jsx`, which already hydrates tenant context from the authenticated profile response.

`backend/tests/integration/auth.test.js` now asserts that the profile response tenant association matches the tenant association returned by the registration fixture. The integration test was added but could not be executed in this environment because Jest and a test database are unavailable.

### 2. Tenant gateway route and page

`frontend/src/routes/AppRoutes.jsx` registers `/tenant` inside the existing `ProtectedRoute` and `ProtectedLayout` tree. The new `TenantGatewayPage` displays either:

- a server-profile-derived institution-context state, or
- a no-institution-context state with a link to `/tenant/join` and invitation guidance.

It does not create a tenant, accept a browser-selected tenant ID, offer arbitrary institution switching, or imply that a platform administrator automatically has institutional financial authority. It intentionally does not display an institution name or membership status because the current profile contract does not provide those data.

### 3. Invitation join behavior

`frontend/src/pages/TenantJoinPage.jsx` continues to use the existing authenticated invitation-redemption API. Error mapping was expanded for the known server error codes, and successful redemption now returns the user to `/tenant` after the existing auth refresh step rather than redirecting to group creation. The UX does not simulate a separate invitation preview/verification endpoint that the backend does not expose.

The existing invitation service and `TenantInvitation` model were preserved. No parallel invitation model, membership authority, authentication system, Redis namespace, or financial ledger was introduced.

### 4. Navigation and route metadata

`frontend/src/navigation/navigationRegistry.js` adds an authenticated Institution entry at `/tenant`. The Finance entry now points to `/finance`. `frontend/src/security/rbacPolicy.js` sends Finance Officer and Finance Auditor dashboard routing to `/finance`.

`frontend/src/routes/routeConfig.js` includes route metadata for `/tenant`, `/tenant/join`, `/finance`, and `/finance/billing-operations`. Its component-reference validator now recognizes React lazy/memo wrappers, avoiding false negatives for lazy-loaded pages.

## Current capability boundaries

The model in `backend/models/User.js` currently supports a single `User.tenantId` association. This implementation therefore restores the server-authoritative context for that existing association; it does not deliver multi-membership switching or a full membership lifecycle. The following remain unimplemented/unverified at the domain level:

- multiple simultaneous institutional memberships for one user;
- tenant switching through a server-authorized membership-context API;
- distinct pending, suspended, and revoked membership states;
- tenant membership approval and reactivation workflows;
- cross-tenant API penetration testing and concurrent database redemption testing.

Those features require an approved domain model and migrations/service integration, not a frontend-only selector.

## Financial boundary

Tenant invitation redemption only updates the existing user-to-tenant association and audit evidence. It does not create a contribution, loan, wallet credit/debit, payment, financial transaction, ledger posting, receipt, or settlement. The established financial services remain the only authorities for those operations.

## Verification

- New tenant/finance source-contract tests: 6/6 pass.
- Existing route/navigation/dashboard/billing contract tests: 25/25 pass.
- RBAC static gate: PASS.
- Financial static gate: PASS.
- Database-backed authentication integration test: added, not executed.
- Live invitation redemption, MongoDB transaction, Redis interaction, and browser journey: not executed.

See `TENANT_E2E_TEST_REPORT.md`, `SECURITY_ASSESSMENT.md`, and `PRODUCTION_READINESS.md` for the limits and blockers.
