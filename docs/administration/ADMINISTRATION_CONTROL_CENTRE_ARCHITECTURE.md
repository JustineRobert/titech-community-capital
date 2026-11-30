# TITech Administration Control Centre — Architecture and Current State

**Assessment date:** 30 November 2026  
**Product:** TITech Community Capital  
**Legal organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating control:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Intended architecture

The control centre must remain a view and command surface over canonical TITech services. The target request chain is:

`Authenticated principal → server-side permission check → trusted tenant/resource scope → approval policy (when required) → canonical domain service → MongoDB transaction/persistence → append-oriented audit → approved outbox/domain events → refreshed authorized view`.

The frontend must not become an authority for tenant IDs, roles, financial status or service readiness. Authentication remains the existing JWT + HttpOnly refresh-cookie stack; authorization remains the existing RBAC/permission service and tenant middleware; financial effects remain in the canonical financial transaction, ledger, payment, outbox and reconciliation services.

## Actual control-plane wiring inspected

- `frontend/src/main.jsx` mounts the active `frontend/src/routes/AppRoutes.jsx` tree.
- `/platform` is now registered as an authenticated route in that tree.
- `/platform/billing` remains a separate protected route with its existing billing-role guard.
- `/admin` renders `AdminDashboard`; `/admin/access` renders `AccessGovernance` under the existing administrative route guard.
- `backend/routes/index.js` mounts `platformDashboardRoutes` at `/api/admin` (and legacy `/api/members`, `/api/reports`) and mounts the canonical RBAC router at `/api/rbac` and `/api/v1/rbac`.
- `/api/admin` dashboard/activity reads require authenticated `platform_admin`.
- RBAC routes expose `/policy`, `/me`, tenant creation, user listing, role assignment, user disable and group-membership transitions with named backend permissions.
- The canonical route registry mounts Agriculture, identity onboarding, refugee-partner, insurance and consent domains under authenticated tenant authorization.

## Important integration boundary

`backend/controllers/adminManagement.controller.js`, `backend/services/admin/adminManagement.service.js`, `backend/routes/admin.routes.js`, and `backend/routes/v1-production-routes.js` are present in the repository, but the inspected canonical `backend/routes/index.js` does not register these admin-management routers. Presence in source is not evidence of available API functionality. They must not be mounted wholesale without a route-by-route ESM, authentication, tenant-scope, permission, audit and financial-invariant review.

## Reused authorities

- User/account authority: canonical `User` model and authentication/session logic.
- Tenant/institution authority: canonical tenant/institution services and trusted tenant resolution.
- Group/member authority: existing `Group` and `Member` domains.
- RBAC authority: `backend/security/rbacPolicy.js`, `backend/services/rbacService.js`, and `backend/routes/rbac.js`.
- Audit authority: existing `AuditLog`/audit service.
- Financial authority: canonical `FinancialTransaction`, double-entry ledger, payment orchestration and reconciliation.

## Current limitation

This increment adds Platform Home and corrects Agriculture KPI source semantics; it does **not** deliver the full admin CRUD, institution/group lifecycle, approval queue, emergency access, configuration management or a complete platform audit centre. These remain explicit work items in the capability and gap matrices.
