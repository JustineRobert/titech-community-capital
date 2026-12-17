# USSD provider contract and UAT matrix

## Provider-neutral contract present

- Callback: `POST /api/v1/channels/ussd/providers/:providerCode/callback`.
- Adapter functions: `verifyCallback(request)`, `normalizeCallback(request)`, `serializeResponse({ action, message })`.
- Canonical payload validates provider code, E.164 MSISDN, provider session/request IDs, service code and bounded input.
- Network classification must be supplied by the authenticated adapter; no phone-prefix inference.
- Caller-supplied `tenantId`/`memberId` are discarded from normalized callback payload.
- Response actions are `CONTINUE` or `END`; responses are rejected when the provider-configured length limit is exceeded.
- Provider allowlist is empty and `TITECH_USSD_ENABLED=false` in templates.
- `TITECH_USSD_TRANSACTION_FEATURES_ENABLED=false` in templates.

## Provider status

| Provider | Adapter | Contract | Credentials / shortcode | UAT | Production |
|---|---|---|---|---|---|
| MTN Uganda USSD | No verified adapter configured | Provider-neutral interface only | NOT PROVIDED / NOT VERIFIED | NOT RUN | DISABLED |
| Airtel Uganda USSD | No verified adapter configured | Provider-neutral interface only | NOT PROVIDED / NOT VERIFIED | NOT RUN | DISABLED |
| Other aggregator | No adapter configured | Provider-neutral interface only | NOT PROVIDED / NOT VERIFIED | NOT RUN | DISABLED |

## Evidence required per provider

Obtain the current written Uganda-specific protocol, legal provider identity, authorization/contract, shortcode allocation, callback transport/signature and raw-body rules, nonce/timestamp/replay policy, payload schema, encoding and character limits, session expiry/retry rules, sandbox credentials, test SIMs, UAT schedule, support escalation, data-processing terms, SLA and written go-live approval. Separately verify mobile-money collection/disbursement authorization; a USSD shortcode does not itself provide payment capability.
