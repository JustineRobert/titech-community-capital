# Tenant security assessment

**Assessment date:** 2026-11-30  
**Assessment type:** source review and static contract checks; not an independent penetration test.

## Controls observed and preserved

- Authentication for `/tenant` and `/tenant/join` remains in the existing `ProtectedRoute` tree.
- Tenant context in `/api/auth/me` is sourced from the authenticated, server-loaded user record.
- Existing access-token/refresh-cookie/session architecture was not replaced.
- Invitation redemption uses the canonical authenticated route and rate limiter.
- Existing invitation code lookup uses a hash rather than storing/reusing the raw code as the lookup authority.
- The existing invitation policy checks expiry, revocation and allowed-use limits.
- The tenant association is resolved from the invitation record, not a client-selected tenant identifier.
- The membership update is performed under the existing MongoDB transaction flow where the configured database supports transactions.
- Existing audit behavior for invitation membership redemption remains intact.
- New UI text explicitly states that platform administration does not automatically grant institutional financial access.
- Finance routes continue to use the pre-existing role guard for Platform Admin, Finance Officer and Finance Auditor.
- No second auth stack, JWT authority, Redis namespace, tenant authority, ledger, or direct frontend financial write path was introduced.

## Controls not proven in this execution

The current source model has one `User.tenantId` field and no proven many-to-many membership authority. Consequently, this change does not establish:

- cross-tenant isolation across all financial and non-financial APIs;
- a secure multiple-membership switch operation;
- stale-session invalidation after membership suspension/revocation;
- complete tenant-scoped cache/background-job enforcement;
- independent authorization testing for all tenant-sensitive controllers;
- MongoDB concurrency/rollback behavior under an actual replica set;
- Redis tenant cache isolation under a live Redis instance;
- browser-level IDOR/role-escalation testing.

No switcher or fabricated membership statuses were added because the server model and service contract do not currently support them.

## Invitation threat controls requiring live proof

The existing invitation implementation provides source-level safeguards, but integration testing is still needed for race conditions, max-use exhaustion, replay, transaction rollback, rate-limit behavior, code expiry boundaries, issuer policy, email binding (where configured), and audit persistence. Raw invitation tokens must remain excluded from logs and audit payloads.

## Financial controls

Membership join is not a financial event. It must not post to the ledger, update balances, create a payment, or infer settlement. Existing financial static gate passed; live financial regression was not executed.

## Security conclusion

The route and profile-context changes preserve the existing security architecture and passed the available RBAC/source checks. The Tenant subsystem is **not security-certified or production-approved**. Complete API-level tenant isolation, multi-user integration testing, concurrency proof and an independent security assessment before institutional production use.
