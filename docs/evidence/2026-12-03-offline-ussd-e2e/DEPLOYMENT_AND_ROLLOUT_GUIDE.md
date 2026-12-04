# Deployment and Rollout Guide

## Preconditions

Use Node.js `>=24.15.0` and npm `>=11.0.0`. Start from a clean, verified clone with the intended branch and complete dependency lockfiles. This archive has no Git metadata; fetch the authoritative remote branch independently and reconcile this patch rather than blindly replacing a newer working tree.

## Suggested controlled sequence

1. Review `CHANGED_FILES.md` and the actual source diff in a clean Git worktree.
2. Install dependencies from the committed lockfiles using the repository's documented safe-install process.
3. Run `npm run check:runtime`, `npm run validate:syntax`, `npm run audit:theme`, `npm run audit:organization`, `npm run audit:contacts`, `npm run rbac:gate`, `npm run check:financial`, `npm run check:ussd` and `npm run test:offline-outbox-owner`.
4. Run the complete `npm run check`, `npm run test:ci` and `npm run build` suites.
5. Start isolated MongoDB replica-set and Redis test services; run offline device registration, signature, idempotency, transaction rollback and USSD session integration tests.
6. Run browser E2E with two distinct tenants/users on a shared browser profile, including IndexedDB migration, account switch, logout/login, offline restart, queue retry and failed acknowledgement.
7. Verify that events without owner metadata remain quarantined and are handled according to an approved retention/recovery policy.
8. Run USSD using an internal test gateway first; only then use the actual provider sandbox after contract, shortcode, callback authentication and credentials are approved.
9. Perform the full group/institution/pilot workflow with approved test participants and no real money unless all financial and regulatory approvals are in place.
10. Capture screenshots, accessibility evidence, restore-drill logs and external approvals.
11. Keep feature flags disabled until each independent gate passes; use controlled staged rollout and rollback.

## Production controls

- `productionApproved` must remain `false` until the existing independent approval gate is satisfied.
- Offline financial sync must remain disabled/not-ready until registered device signature verification, durable idempotency, receipts, reconciliation and atomic financial processing pass.
- USSD must remain globally/provider disabled until real callback authentication and external provider approval pass.
- No live payments, lending, insurance distribution, custody or regulated deposit activity should be enabled solely because software source exists.
