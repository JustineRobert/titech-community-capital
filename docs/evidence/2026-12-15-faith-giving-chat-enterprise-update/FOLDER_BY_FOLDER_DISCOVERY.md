# Folder-by-folder discovery and implementation map

## 1. `backend/modules/faith-community-giving/`

- `faithGiving.routes.js`: adjusted route middleware order. `requirePermission` now runs before `requireCapabilityFlag` for campaign, pledge and expense operations.
- `faithGiving.public.routes.js`: inspected and retained. Public GET endpoints remain separate and do not use the protected capability flag.
- `faithGiving.controller.js`: inspected and retained. Database/network dependency failures remain distinct from capability-disabled responses.
- `faithGiving.service.js`: inspected and retained. The service contains campaign, pledge and expense-request lifecycles, not a real donation collection/ledger settlement engine.
- `faithGiving.policy.js`: existing minor-unit validation, lifecycle and allow-list DTO rules retained.
- `faithGiving.public.routes.test.js`: expanded to guard permission-before-capability ordering and feature-disabled response semantics.
- `models/`: campaign, pledge and expense models retained; no schema migration added.

## 2. `backend/routes/` and `backend/bootstrap/`

- `backend/routes/index.js`: inspected. Public `/api/v1/faith-giving/public` and authenticated `/api/v1/faith-giving` are separate mount points. Existing authentication and tenant authorization remain on the protected mount.
- `backend/routes/index.js` readiness/health handlers: inspected. Health returns a light HTTP 200 status record; readiness evaluates application bootstrap, direct database readiness and registered dependency checks.
- `backend/bootstrap/ApplicationBootstrap.js` and `backend/bootstrap/readinessState.js`: inspected. Feature flags that are not registered as readiness checks do not automatically block global readiness. Faith Giving's feature flag is not a global readiness dependency in the inspected source.
- No health or readiness behavior was changed because the global and feature-specific availability contracts are intentionally different.

## 3. `backend/middleware/`

- `capabilityFeatureFlag.js`: inspected and retained. It returns a safe HTTP 503 `CAPABILITY_DISABLED` response with `retryable:false` whenever the named feature flag is not explicitly true.
- `platformPermissions.js`: inspected; existing Faith Giving operation permission identifiers and role mappings retained.
- Authentication/tenant middleware retained; no bypass or replacement.

## 4. `scripts/tests/`

- `faith-giving-donations-contract.test.mjs`: updated to the new correct route ordering so the regression suite does not enforce the earlier authorization-masking sequence.
- The repository's existing source contract and gate scripts were run; no tests were deleted or skipped to obtain a passing status.

## 5. `backend/modules/chat/`, `frontend/src/pages/`, `frontend/src/navigation/`

No Chat application source was modified in this increment. The already present protected `/chat` route, server-side capability status, inbox page, canonical registry discovery, Dashboard shortcut and Platform Home service listing were revalidated through the current source gate. The source gate reports 12 PASS / 2 BLOCKED; Redis multi-instance adapter and two-user browser E2E remain blockers.

## 6. `frontend/src/branding/`, `branding/`, `frontend/src/styles/`, dashboard roots

No palette, logo or theme rewrite was needed. The repository has a single nine-colour official palette and shared semantic theme contracts. The theme audit passed (88 CSS files and 17 Dashboard theme contracts). Applying another design system would introduce avoidable inconsistency, so the existing design system was preserved.

## 7. `docs/evidence/`

Added this dated execution evidence package. Existing historical evidence folders and historical records were preserved.

## 8. `reports/`

The executed repository gates emit machine-readable report JSON. Generated report files are included in the archive; they are evidence outputs, not a substitute for integration, browser or deployment tests.

