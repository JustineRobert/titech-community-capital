# Administration Control Centre — E2E Test Plan

## Environment prerequisites

- Node >=24.15.0 and npm >=11, as declared by the repository.
- Installed root/backend/frontend dependencies using the guarded project installer.
- Test MongoDB replica set, test Redis, isolated test secrets and a disposable browser profile.
- Six separate identities: Platform Admin, Platform Support (only if a distinct policy role is approved), Tenant Admin A, Tenant Admin B, Group Admin and Member.
- Fixtures with two institutions and two groups; financial history references must be synthetic test fixtures but posted only through canonical test services.
- Approved deterministic provider adapter for test-only provider evidence; never production credentials.

## Test scenarios

1. Platform Home direct route, billing child route and unknown route; verify role gates and no loop.
2. Platform Admin list user; tenant admin list only own tenant; cross-tenant ID access returns 403/404 without mutation.
3. Role assignment with allowed/forbidden role matrix; verify token/session version increment, refresh token revocation and audit event.
4. Disable account; replay existing refresh cookie and access token; confirm access is rejected. Re-enable only after an approved lifecycle API exists.
5. Session view/revoke; confirm actor permission and target scope and actual session invalidation.
6. Tenant create with valid and duplicate identifiers; atomic persistence and retry behavior.
7. Group membership approve/reject/suspend/reinstate/remove/role; validate history, scope, permission and duplicate requests.
8. Institution/group/member lifecycle across separate tenants; test maker-checker and preserve all financial references.
9. Audit activity pagination/search/export and immutable/tamper-evident evidence.
10. Administration KPI data state: LOADED, EMPTY, UNAVAILABLE, STALE, ERROR and FORBIDDEN; confirm financial null/unavailable never renders as zero.
11. Approval queue: requester cannot approve own request; duplicate/conflicting decisions are atomic; expired/cancelled states.
12. Admin management direct API calls while hiding UI controls; verify backend independently rejects unauthorized operations.

## Negative cases

Manipulated tenant ID, mass assignment, unknown role, self-promotion, self-disable, unsupported hard delete, duplicate retry, stale version, invalid lifecycle transition, missing audit context, failed DB transaction, unavailable Redis, leaked refresh token, sensitive field injection and export scope escape.

## Evidence required

Capture Playwright traces/screenshots, request/response artifacts with secrets redacted, persisted before/after records, audit IDs, session version/refresh-token state, tenant-boundary results, test command/version, database setup and teardown logs. Mark each scenario BLOCKED rather than PASS when prerequisites are absent.
