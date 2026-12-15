# 06 — Institutional onboarding, community groups and pilot scope

## Source inspection

The archive contains group-domain foundations under `backend/modules/groups/` and older onboarding candidates under `backend/modules/onboarding/`. It also contains onboarding UI candidates under `frontend/src/pages/onboarding/`.

The inspected onboarding route file `backend/modules/onboarding/onboarding.routes.js` is CommonJS even though the backend package declares ESM, and it is not mounted in the canonical backend route registry. The inspected SACCO registration and onboarding dashboard pages are not active application routes. These are source artifacts, not proof of an operational onboarding journey.

## Applied in this increment

- Preserved the existing group domain and policy implementation without introducing a parallel group or financial model.
- Re-ran the three focused existing group policy suites covering group wallet policy, invitations and contribution capability.
- The three suites completed with **18 passed, 0 failed**.
- Kept group contribution/payment activation subject to the existing capability and financial controls.

## Not implemented or not verified

This increment does **not** complete institution qualification/due diligence, external document verification, authorized tenant provisioning, institutional staff setup, complete member application/KYC/consent lifecycle, governance/leadership approval lifecycle, separate SACCO/VSLA/Chama/ROSCA/cooperative financial semantics, canonical group-to-account mapping, payment-to-ledger-to-reconciliation integration, or durable pilot management.

No unreviewed onboarding router was mounted. No generic group type was treated as proof of licensing, deposit-taking authority, lending authority, payment-service authority or insurance authority. No financial product was activated by this remediation.

## Next implementation gates

1. Select the canonical tenant/institution model and establish the authority for tenant creation and sponsor relationships.
2. Convert or replace the legacy onboarding route candidate within the declared ESM architecture only after route, model, permission and consumer analysis.
3. Model institution verification, approval scope, expiry, rejection and suspension as auditable states.
4. Implement group-type-specific rules while sharing the existing tenant, member, permission and canonical financial authorities.
5. Complete database-backed group/member/financial integration tests and two-tenant Playwright journeys.
6. Require independent external and legal/regulatory evidence before a pilot is marked authorized for regulated activity.

## Result

<badge>PARTIAL</badge> Existing group-policy regression tests passed. Full institutional onboarding, distinct group financial lifecycles and pilot E2E remain incomplete/unverified.
