# 07 — RBAC, tenant security and privacy review

## Changes applied

- Added report action permissions to the canonical `backend/security/rbacPolicy.js` permission catalogue and scoped role grants.
- Added `backend/security/reportPolicy.js` to map approved report types to specific report permissions and to build tenant scope from the server-resolved Tenant document.
- The tenant report routes are mounted behind the existing authentication and tenant-resolution middleware. The report route does not accept a tenant ID from query, body or headers as the authority for report scope.
- Date input is validated as a real `YYYY-MM-DD` calendar date. The maximum requested interval is 10 years. The request limit is constrained to 1–5000 rows.
- Report errors avoid returning report contents or tenant identifiers in logs.
- Existing group policy tests were run as a regression check.

## Tests executed

`node --test backend/tests/unit/chat/chatAvailability.test.mjs backend/tests/unit/platform/reportPolicy.test.mjs`

- 6 tests passed.
- 0 failed.

`node --test tests/unit/groups/group-wallet-policy.test.mjs tests/unit/groups/group-invitation-policy.test.mjs tests/unit/groups/group-contribution-capability.test.mjs`

- 18 tests passed.
- 0 failed.

## Security boundaries not independently verified

No MongoDB-backed adversarial test, two-tenant API test, authenticated Playwright test, production penetration test, session replay test, WebSocket room manipulation test, refresh race test, or live CORS/CSRF deployment test was possible in this environment. The existing source-level auth implementation was reviewed but not altered in this increment. Its real concurrency and cross-tab outcomes remain unproven.

A code-level permission addition is not a substitute for verifying the role/tenant combinations at runtime. External security review remains required before production approval.

## Privacy constraints

No live credentials, tokens, session cookies, provider secrets, financial account data or user documents were added to the evidence bundle. No live Airtel data was processed.

## Result

<badge>PARTIAL</badge> Static policy tests pass; runtime tenant-isolation and security verification remain blocked.
