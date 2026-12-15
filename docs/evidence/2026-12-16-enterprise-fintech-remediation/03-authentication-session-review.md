# 03 — Authentication and session review

## Existing canonical implementation inspected

- `frontend/src/services/api.js` is the canonical frontend API client used by the application.
- Access-token state is held in module memory (`let accessToken = null`). `localStorage`/`sessionStorage` access in this file is for tenant/device context values; the token helper explicitly documents that the access token is not persisted there.
- The refresh token is held by the backend/browser HttpOnly cookie boundary and is not read by JavaScript.
- `refreshAccessToken()` uses one module-level `refreshPromise` to collapse concurrent requests in a tab.
- Where the browser supports Web Locks, the code requests the same-origin exclusive lock `titech-auth-refresh` before performing rotation.
- `frontend/src/context/AuthContext.jsx` uses the existing `titech-auth` BroadcastChannel to synchronize session-state transitions without broadcasting the access token.

## Changes in this increment

No second auth client, token store, refresh endpoint or session authority was introduced. No authentication code was replaced. This was an inspection and preservation decision because the existing canonical client already contains in-tab single-flight coordination and Web Locks cross-tab coordination where available.

## Not proven

The archive-only environment prevented:

- Concurrent 401 browser request replay tests.
- Multi-tab refresh contention and Web Locks fallback tests.
- Refresh-token rotation/reuse integration against MongoDB.
- Cookie `SameSite`, `Secure`, CSRF and domain validation in deployed origins.
- Session revocation and cross-tab logout E2E.
- Transparent report-load recovery while preserving filters.

Therefore the existing source patterns are documented as **implemented in source**, not operationally or security-tested in this run. Refresh-token rotation, replay/reuse detection and cookie configuration still require server-backed tests and deployment review.
