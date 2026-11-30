# Platform Home and Service Discovery Architecture

## Canonical browser routes

- `/platform` — authenticated Platform Home and authorized service discovery.
- `/platform/billing` — existing read-only Billing Control Centre, retained as a distinct route guarded by the existing billing roles.

The active router is `frontend/src/routes/AppRoutes.jsx`, mounted from `frontend/src/main.jsx`. The older `frontend/src/App.jsx` is not the active route registry for the inspected entrypoint. The prior mismatch was that `roleDashboard('platform_admin')` returned `/platform` while the active route table had no `/platform` registration. The implementation adds the missing route without introducing a second router or redirecting Platform Home to Billing.

## Discovery model

Platform Home consumes the existing `navigationRegistry.js` role-filtered registry. Internal admin and billing links use `platformDiscovery` metadata; the public product catalogue continues to use its separate `discovery` metadata. This avoids exposing internal admin services in the public catalogue by accident.

The page describes route registration, not operational readiness. It explicitly does not claim that a backend, database, external provider, institution partnership or insurer integration is available merely because the client route exists.

## Verification boundary

Source route contract tests pass. Direct browser navigation, refresh, login return, expired session, browser history, responsive screenshot and production SPA fallback were not exercised because the runtime/dependency/browser setup is unavailable. An unknown route should still use the canonical not-found route; its browser behavior remains unverified.
