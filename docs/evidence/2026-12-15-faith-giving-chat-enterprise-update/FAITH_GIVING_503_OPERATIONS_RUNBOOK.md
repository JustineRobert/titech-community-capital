# Faith Giving 503 — operator runbook

## 1. Understand the endpoint contract

| Request | Expected outcome |
|---|---|
| `GET /api/v1/faith-giving/public` | `200` with an allow-listed array of currently public campaigns, possibly an empty array. It is read-only. |
| `GET /api/v1/faith-giving/public/:publicReference` | `200` for a public, published, date-active campaign; otherwise `404` or a partner-eligibility denial. |
| Protected route without a valid session | `401` from canonical authentication middleware. |
| Protected route for a user lacking the action permission | `403` from action authorization. |
| Protected route for an authorized user while `TITECH_FAITH_GIVING_ENABLED` is false/unset | `503` with `error.code=CAPABILITY_DISABLED` and `retryable=false`. |
| Protected route when enabled and database/service is operational | The route's documented success status and tenant-scoped response. |
| Protected route when enabled but the database is unavailable | A safe dependency-unavailable response; no successful fallback is fabricated. |

## 2. Interpret health and readiness correctly

- `/api/v1/health` is a lightweight health metadata response and always returns HTTP 200 from the inspected route handler. It is not a Faith Giving check.
- `/api/v1/ready` evaluates application bootstrap state, database readiness and registered dependency checks. The Faith Giving feature flag is not registered as a global readiness dependency in the current source.
- A globally ready application may therefore keep Faith Giving disabled. Use the specific route response and structured server diagnostics to determine the feature state.

## 3. Diagnose `CAPABILITY_DISABLED`

1. Capture the full response body, headers, request ID and correlation ID. Do not paste access tokens, cookies, personal information or provider secrets into a ticket.
2. Search backend structured logs using the request/correlation ID.
3. Check the backend environment configuration for the exact variable name `TITECH_FAITH_GIVING_ENABLED`. Do not print the complete environment or dump secrets.
4. When the flag is absent or not `true`, the 503 is the intended fail-closed response. Do not add retry loops; the payload states `retryable:false`.
5. Confirm the intended operating scope and obtain the required institution, safeguarding, compliance and internal release approvals before considering activation.
6. If the flag is explicitly true, inspect the controller/service error classification and MongoDB health. A DB timeout is a different failure from `CAPABILITY_DISABLED`.

## 4. Controlled activation boundary

The existing flag only makes the current campaign, pledge and expense-request capabilities reachable. It does **not** activate a verified donation collection provider, cash settlement, receipt issuance, ledger posting or reconciliation. Do not represent it as enabling payment collection.

Before enabling this capability in an isolated non-production environment:

- Use the supported Node/npm runtime and a transaction-capable MongoDB replica set.
- Verify required campaign, pledge, expense and audit indexes through the existing migration/index tooling.
- Verify tenant ownership, action permissions, independent campaign review, safeguarding/partner checks and idempotency.
- Run the database-backed API tests with controlled test data.
- Keep actual money movement disabled; no payment adapter or settlement proof is present in this module.

For production, maintain the flag disabled until the full feature-specific release and external approval requirements are satisfied. Never change it merely to eliminate the 503.

## 5. Public campaign and refugee/host-community controls

Public listing is not proof of donation capability. It only publishes campaigns meeting status, visibility, active-date and DTO allow-list rules. Refugee-and-host-community scoped campaigns also require the platform's verified refugee-serving partner profile and safeguarding/review conditions. This is a workflow check, not proof of a regulator's approval or of individual participant eligibility.

## 6. Recovery

- For a feature intentionally disabled: no recovery action is required; keep it disabled and communicate the capability state.
- For a database outage: restore the database through the normal incident procedure, confirm replica-set and transaction readiness, then re-run controlled database-backed checks.
- For a failed deployment: do not hot-edit production flags as a workaround. Restore the last verified source/deployment through the authorized release process and preserve audit/data history.
- After any recovery: verify public reads, authentication, action permission, tenant scoping, idempotency and audit persistence before considering broader activation.

## 7. Known limitation

This module does not yet provide an end-to-end donation/payment lifecycle. Do not issue a payment receipt, report settled cash or write a ledger posting based on a pledge, request, provider acknowledgement or public campaign view.

