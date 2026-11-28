# Release decision — 28 November 2026

**NOT READY · NOT PRODUCTION APPROVED**

`productionApproved=false` must remain unchanged.

## Reasons

1. Supported runtime and deterministic dependency installation are not verified in this runner (Node 22.16.0/npm 10.9.2; dependencies absent).
2. Frontend production build, backend Jest and frontend Vitest have not executed.
3. MongoDB/Redis-backed integration, financial transaction replay, provider settlement, reconciliation writes and tenant-isolation attack tests have not executed.
4. SaaS billing is read-only; the subscription, invoice, allocation, refund, settlement and canonical billing posting lifecycles remain incomplete.
5. Referral routes/workspace are not canonically mounted; existing referral code has CommonJS/ESM incompatibilities and no end-to-end proof.
6. TITechChat's canonical API, protected workspace, socket events, room authorization, Redis adapter, tenant-scoped persistence and browser E2E remain blocked.
7. Independent security assessment, data-protection/legal/regulatory reviews, partner/provider/insurer approvals, real institutional pilots, deployment repeatability, backup/restore and rollback evidence remain external blockers.

## Safe release posture

- Keep live billing collection, subscription entitlement mutations, referral rewards, member Chat, live payment providers and insurance capabilities disabled until their specific gates pass.
- Continue using the canonical authentication, tenant, RBAC, audit, payment, ledger, reconciliation and feature-flag infrastructure.
- Do not generate member balances or receipts from UI state, provider request acceptance or unverified callbacks.
- Support refugee and host-community users only within approved institutional partner workflows; insurers retain underwriting, cover and claims decisions.
- Keep historic records immutable and preserve the existing circular logo, nine-colour palette and light/dark theme.

## Next required execution

Run this archive in a supported Node 24.15.x/npm 11.x environment, install from lockfiles, provision isolated MongoDB replica-set and Redis services, then implement/refactor Referral and TITechChat through the canonical ESM/auth/tenant/RBAC lifecycle. Complete billing write-side only after the plan/pricing, invoice, canonical posting, provider settlement and accounting policies have working services and tests. Execute browser E2E and independent legal/security/partner gates before any release promotion.
