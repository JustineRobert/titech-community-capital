# USSD Implementation Inventory

## Canonical source map

| Source | Observed responsibility | Status |
|---|---|---|
| `backend/modules/ussd/ussd.routes.js` | Canonical ESM callback route mounted under `/api/v1/channels/ussd` | Source present; callback remains feature-flagged and dependency-injected |
| `backend/modules/ussd/` | Provider-neutral callback contracts, menu engine, registry and service boundaries | Contract tests pass; live runtime integration not proven |
| `backend/modules/ussd/tests/ussd-contract.test.mjs` | Provider callback, menu, provider capability and lifecycle contract tests | 10 tests PASS in the recorded run |
| `docs/architecture/ussd-multi-telco-implementation.md` | Multi-provider architecture intent | Documentation is not evidence of provider certification or connection |
| `docs/api/ussd-api-contract.md` | API contract | Must be compared with active mounted route before a provider rollout |
| `docs/security/ussd-callback-security.md` | Callback threat/security expectations | Does not establish a verified provider signature implementation |
| `backend/services/ussdSessionService.js`, `backend/services/ussdService.js` | Legacy CommonJS-style implementation under ESM backend boundary | Legacy/unmounted; not promoted into active ESM callback path |

## Findings

- The active route is feature-flagged, provider-allowlisted and depends on a real adapter with callback verification, normalization and response serialization as well as a configured `ussdChannelService` handler.
- No connected production MTN/Airtel shortcode, provider credential, contract, sandbox session or externally authorized callback was available in this execution.
- The legacy Redis session services are not proof of a Redis-backed session service wired into the canonical ESM route. Do not infer active USSD sessions merely from their source presence.
- The provider-neutral test gateway/contract tests do not equal a live telecom sandbox integration.
- Language support remains limited to reviewed content; unreviewed translations must remain disabled for financial/legal disclosures.

## Decision

Keep USSD disabled by default. Keep provider callback access separate from any financial transaction capability. Do not advertise USSD payment completion or a live telecom integration until the actual provider's contract, signature/authentication format, callback endpoint, shortcode, sandbox tests and external approval are evidenced.
