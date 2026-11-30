# Administration Capability Matrix — 30 November 2026

Status definitions: **IMPLEMENTED / SOURCE-VERIFIED** means a route/service is registered or the referenced source contract exists; it does not imply live DB/E2E proof. **PARTIAL** means only a narrow subset exists. **NOT WIRED** means implementation files exist but are absent from the canonical route registration. **NOT VERIFIED** means runtime/dependency evidence is unavailable.

| Capability | Observed implementation | Status | Remaining work |
|---|---|---|---|
| Administration overview | `/api/admin/stats`, `/api/admin/activity`; null/unavailable financial and approvals metrics | PARTIAL | Add authoritative institution/member/suspended/pending metrics, health/alerts and drill-down only when canonical sources are wired |
| Platform Home | Authenticated `/platform` route, role-filtered navigation-based discovery | IMPLEMENTED / CONTRACT-TESTED | Browser test, service-readiness API and deployed SPA fallback |
| Billing view | `/platform/billing`, separate billing-role guard, existing read-only GET API | EXISTING / READ-ONLY | Keep write/settlement operations disabled until separately approved |
| User listing | `/api/rbac/users`, server scopes platform admin globally and other actors by tenant; current response bounded to 1,000 | PARTIAL | Server pagination/filtering, browser workflow, create/invite and full lifecycle |
| User role assignment | `PATCH /api/rbac/users/:userId/role`, canonical `assignUserRole`, token/session version increments and refresh-token revocation | PARTIAL | Maker-checker for sensitive elevation, richer scope assignments and dedicated role lifecycle history |
| User disable | `PATCH /api/rbac/users/:userId/disable`; sets disabled/inactive, advances security/session versions, revokes refresh tokens, writes tenant audit where tenant exists | PARTIAL | Reinstate/enable flow, admin-created invitations, closure/retention and end-to-end session-expiry proof |
| User profile update | UI component contains unsupported legacy PUT action; no corresponding canonical route found in mounted registry | NOT WIRED | Implement allowlisted profile service and API or remove unsupported control before release |
| User hard delete | UI component contains legacy DELETE action; no canonical delete endpoint found in mounted registry | UNSUPPORTED / MUST NOT BE USED | Replace with governed closure/archive and retention process |
| Session administration | `/api/auth/admin/sessions` and delete-by-session ID with `SESSION_VIEW_ANY` / `SESSION_REVOKE_ANY` | SOURCE-VERIFIED | Verify exact permission policy, user-level scope, pagination and actual revocation in live auth/browser test |
| Member lifecycle | Canonical member and group read/management services exist elsewhere | PARTIAL | No complete platform-level member create/transfer/suspend/archive UI and approval path proven |
| Institution lifecycle | Canonical tenant/institution and onboarding paths exist | PARTIAL | No full admin verification/approve/suspend/reinstate/close E2E in this increment |
| Group lifecycle | Canonical group and membership APIs exist; RBAC has group membership transition | PARTIAL | No complete admin group lifecycle, leadership approval, archive and ledger-mapping E2E |
| Access governance | `/admin/access` lists users and calls canonical role assignment API | PARTIAL | Permission-level matrix UI, scope assignments, maker-checker and self-approval tests |
| Approval centre | Domain-specific reviews exist (e.g. producer/buyer/delivery) | NOT CENTRALIZED | No single authoritative platform approval queue/contract |
| Audit/activity | `/api/admin/activity` reads canonical `AuditLog`, paginated, platform-admin guarded | PARTIAL | Search filters, event detail, approved export and immutability verification |
| System health/configuration | Various runtime/health modules exist | NOT INTEGRATED | Consolidated safe health surface, incident state, feature flag approvals and config change controls |
| Tenant isolation | Canonical middleware/service checks exist and static RBAC gate passes | SOURCE-VERIFIED / RUNTIME NOT VERIFIED | Cross-tenant adversarial DB-backed API/browser tests |
| Critical approvals | Maker-checker patterns exist in select domains | PARTIAL | Central policy, approval records, expiry, conflict handling and independent approver enforcement across admin operations |

No row marked partial should be interpreted as a production-complete feature.
