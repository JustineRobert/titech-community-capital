# TITech Community Capital — archive baseline and Faith Giving 503 root-cause assessment

**Assessment date:** 15 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD  
**ERN:** 80049233029029  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Source provenance

- Input archive: `titech-community-capital-main.zip`.
- Input archive SHA-256 verified in this execution: `187466d721119c4a09da7c735fec707fc27c6fcc101e5449882149cca7635d34`.
- The ZIP contains 4,657 regular files and no `.git` directory.
- Because there is no Git metadata, local branch, HEAD, status, ancestry, commit, and exact remote `main` SHA cannot be established from the supplied archive.
- No remote branch synchronization, commit, push, merge, or deployment is claimed.
- No `node_modules` directory was present at extraction.

## Runtime

| Item | Observed | Repository requirement | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| Dependencies | Not installed | Lockfile-backed clean install | NOT RUN |
| MongoDB replica set | Not connected/available for this run | Required for transaction-backed Faith Giving and Chat integration | NOT VERIFIED |
| Redis | Not connected/available for this run | Required for Chat distributed delivery | NOT VERIFIED |
| Browser automation | Not installed/available | Required for real two-user browser E2E | NOT RUN |

A supported-runtime gate was executed and correctly returned BLOCKED. A clean dependency installation and full build were not attempted under the unsupported Node/npm pair.

## Faith Giving route execution trace

The canonical registration in `backend/routes/index.js` deliberately mounts public and protected routers separately:

- `/api/v1/faith-giving/public` → `faithGivingPublicRoutes` with public GET list/detail handlers.
- `/api/v1/faith-giving` → `authenticate`, `tenantAuthorization`, then `faithGivingRoutes`.

The protected router creates:

```js
const enabled = requireCapabilityFlag('TITECH_FAITH_GIVING_ENABLED');
```

The capability middleware returns HTTP 503 whenever that environment variable is not the string `true` after trimming and case normalization. Its stable payload is `CAPABILITY_DISABLED`, `retryable:false`, and includes safe request/correlation identifiers. For standard 36-character UUID request and correlation IDs, the serialized payload is exactly **334 bytes**, matching the observed log's response size. This is a strong match to the reported 334-byte error response.

**Root-cause finding:** the source-defined deterministic 503 path is the server-side capability gate `TITECH_FAITH_GIVING_ENABLED`. The observed 334-byte size matches that middleware's response for standard UUID identifiers. The deployed environment-variable value and actual response body were not supplied or independently retrieved, so the deployed flag state is **NOT VERIFIED**; the code-path root cause is established, while the exact production configuration state remains conditional. If the flag is enabled, execution proceeds to controller/service/database paths and a different dependency failure can still produce a 503.

### Why the public endpoint can return 200

The public router is mounted separately and has no `requireCapabilityFlag` middleware. Its list/detail service only queries campaigns that are `PUBLISHED`, `PUBLIC`, and within their configured active date window. It returns an allow-listed public DTO. Refugee-and-host-community campaigns are additionally filtered against a currently verified partner profile. The DTO explicitly returns `collectionStatus: NOT_ENABLED`.

Therefore, HTTP 200 on `/public` only proves the public handler completed; it does not prove any public campaign exists (the data may be an empty list), that protected administration is enabled, or that money can be collected.

### Why `/api/v1/ready` can return 200

The `/ready` route uses `app.locals.titechReadiness`. `ApplicationBootstrap` evaluates application bootstrap state, direct MongoDB readiness, and the canonical registered dependency readiness checks. The readiness registry uses dependency criticality; Redis/cache and other dependencies may be optional when registered as such. Faith Giving's `TITECH_FAITH_GIVING_ENABLED` flag is not registered as a global readiness check in the inspected source. Consequently, the platform can be globally ready while this optional feature remains disabled. `/api/v1/health` is even lighter: the route returns HTTP 200 `healthy` with route metadata and does not perform feature-specific dependency checks.

These endpoints do not conflict: process/application readiness and feature capability readiness are different contracts. Operators still need feature-specific availability evidence.

## Remediation applied

All 15 protected campaign, pledge and expense route declarations now call `requirePermission(...)` before the `enabled` capability middleware. The outer route mount still enforces authentication and tenant authorization. This preserves fail-closed capability behavior for authorized users while ensuring an authenticated user lacking the operation permission is rejected by the authorization layer instead of having their 403 masked by the feature's 503.

The capability remains disabled unless explicitly configured. This change does not enable Faith Giving, bypass RBAC, grant tenant access, or activate payments.

## Current Faith Giving scope actually found

Source-backed capability includes campaign draft/update/submit/review/publish/pause/close, public campaign read, tenant-owned cash/in-kind pledges, pledge cancellation, budgeted expense requests and independent expense review with audit/transaction logic. Public presentation is allow-listed and clearly says collection is not enabled.

The inspected module does **not** implement a settled donation collection rail, provider callback/settlement path, canonical `FinancialTransaction`/double-entry posting, issued payment receipts, or completed financial reconciliation for Faith Giving. A pledge is not a payment or settled contribution. The existing service should not be described as a complete donation/payment engine.

## Security and privacy boundaries retained

- Public reads expose only published, public, date-active campaigns through an allow-list DTO.
- Tenant reads/writes remain behind authentication and tenant authorization.
- Action-specific permissions remain required.
- Campaign/pledge/expense ownership is tenant-scoped in the service layer.
- Cash and in-kind pledges are distinguished; in-kind offers do not acquire invented monetary value.
- Refugee/host-community campaign publication requires the platform's verified partner/safeguarding conditions; this is not an independent certification of refugee status or an external legal approval.
- Existing financial-account and ledger authorities were not modified.

