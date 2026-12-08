# Retry Policies and Failure Recovery

**Principle:** retry only when the operation is safe to repeat. For financially consequential operations, preserve the original identity, idempotency key, tenant scope and audit trail.

## 1. Policy contract

The runtime retry configuration is defined by the existing application configuration and service-specific policy. This document describes the required behavior; it does not set universal attempt counts, timeouts or backoff values. Those values must be bounded, reviewed against provider/database deadlines and configured for the specific dependency.

Each retryable operation must define:

- operation and dependency;
- transient versus permanent failure classification;
- maximum attempts and elapsed-time/deadline budget;
- backoff strategy and jitter;
- idempotency/deduplication key, if a write is involved;
- retry-after/rate-limit handling;
- circuit-breaker and concurrency behavior;
- terminal state and manual escalation path;
- metrics and audit correlation.

## 2. Operation classes

### Read-only queries

Retry only transient transport errors, temporary dependency unavailability and explicitly retryable rate limits. Respect `Retry-After`, deadlines and bounded backoff. Do not retry validation failures, authorization failures or permanent not-found/business-rule responses as though they were transient.

### Database and Redis operations

Classify connection resets, failovers and transient server errors separately from schema errors, duplicate-key conflicts, invalid data and authorization failures. Use the existing transaction/session and idempotency boundary. A retry must not turn a partially committed financial operation into a second posting. If commit outcome is uncertain, query the durable canonical record before attempting the operation again.

### Payment instruction and provider calls

- Use one stable business transaction reference and idempotency key across retries of the same instruction.
- Record each provider attempt and its outcome independently.
- A request timeout, connection loss or process interruption after submission must enter the canonical `UNKNOWN`/outcome-uncertain state when the provider may have received it.
- Do not create a new instruction or submit a new payment merely because the first response was lost.
- Resolve the outcome through an authenticated provider status query, verified callback or approved reconciliation process.
- Provider acceptance is not settlement; ledger posting requires the existing verified outcome and settlement-evidence rules.
- If the provider does not support idempotent submission or authoritative status lookup, retain the exception for controlled human review rather than retrying blindly.

### Webhooks and callbacks

Authenticate the sender and validate the event schema before processing. Persist a provider event identifier or stable deduplication key. Repeated delivery must be idempotent and must not create another financial effect. Reject invalid signatures and malformed payloads; do not retry an authentication failure as a transient network problem. A callback is evidence only after its authenticity, transaction identity, amount, currency and business meaning are verified.

### Ledger and financial posting

Use the canonical ledger service, database transaction, balanced-journal validation and unique/idempotency constraints. Retry only the same idempotent command after verifying the prior commit result. Never edit posted journal entries, bypass maker-checker, generate a new key to force a second posting, or use a generic retry wrapper around an external money movement and ledger write as one opaque action. Correct posted errors through the approved reversal/correction workflow.

### Notifications and non-financial background work

Email, SMS and push delivery can generally use bounded at-least-once delivery when the message is safe to duplicate or the provider supports a stable delivery id. Record final delivery status and avoid logging sensitive content. Queue replay must not repeat the underlying financial action.

## 3. Retryable versus terminal conditions

| Condition | Default treatment |
|---|---|
| Temporary network interruption before a request is sent | Retry within the operation's budget |
| HTTP 429 with a valid `Retry-After` | Defer and retry within the agreed deadline |
| Temporary 5xx on an idempotent read | Bounded retry with jitter |
| Invalid input or schema | Terminal; correct the request |
| Unauthorized/forbidden | Terminal; correct authorization; do not retry to bypass it |
| Missing financial account mapping | Fail closed; configuration/approval required |
| Provider may have accepted request but response is missing | `UNKNOWN`; query or reconcile before any resubmission |
| Duplicate event already processed | Return the existing durable result; no second financial effect |
| Unbalanced or invalid journal | Stop; raise an integrity exception |
| Malware or document integrity failure | Reject and escalate; never retry by bypassing scanning |

The canonical transaction-state specification and actual service state machine take precedence over this summary. If their state names differ, do not create a second state authority.

## 4. Operational protections

- Apply exponential or decorrelated backoff with jitter where appropriate.
- Bound retries by both attempt count and elapsed time.
- Respect upstream deadlines, provider rate limits and circuit-breaker state.
- Avoid synchronized retry storms after an outage.
- Preserve correlation IDs and tenant context without placing credentials or personal data in logs.
- Publish retry exhaustion, circuit-open and UNKNOWN outcomes to the existing monitoring/exception workflow.
- Ensure graceful shutdown does not acknowledge unprocessed work as completed.

## 5. Required tests

Test transient read recovery, permanent failure classification, duplicate command replay, duplicate callback delivery, concurrent retries, provider timeout after submission, delayed callback, status-query resolution, unknown status, settlement mismatch, ledger commit uncertainty, transaction rollback, worker restart, queue redelivery and retry exhaustion. Tests must assert durable records and the absence of duplicate ledger effects where a database-backed environment is available.

## 6. Canonical references

- `docs/retry/configuration.md`
- `docs/transactions/TRANSACTION_STATE_MACHINE_SPECIFICATION.md`
- `docs/enterprise/financial-invariant-specification.md`
- `docs/bankconnect/BANKCONNECT_SECURITY_AND_APPROVAL_GATES.md`
- `docs/billing/BILLING_PAYMENT_AND_RECONCILIATION_SPECIFICATION.md`
