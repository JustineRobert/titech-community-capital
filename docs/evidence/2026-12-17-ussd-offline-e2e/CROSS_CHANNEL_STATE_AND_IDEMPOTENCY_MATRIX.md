# Cross-channel state and idempotency matrix

| Channel event | Permitted local/channel state | Canonical server state | Financial effect |
|---|---|---|---|
| Web creates intent | Draft/authorized intent according to web RBAC | Server-persisted intent | None until canonical payment/ledger gates pass |
| USSD callback accepted by gateway | Provider transport acknowledged | Authenticated callback/session event only | No posting implied |
| USSD provider prompt/selection | `CONTINUE` / `END` menu response | Server-resolved member/tenant/permission/session | No posting implied |
| Offline event created | `LOCAL_ONLY` / `PENDING_SYNC` | No server record yet | None |
| Offline request sent | `SYNCING` | Not known until durable server response | None |
| Server event accepted | `SERVER_ACCEPTED` / confirmed event receipt | Persisted event and canonical business reference | Only as defined by the canonical service; not synonymous with settlement |
| Payment provider accepted request | Provider processing/accepted | Provider attempt with reference | Not settled |
| Provider outcome ambiguous | `UNKNOWN` | Requires status enquiry/exception | No receipt claiming settlement; no blind retry |
| Settlement evidence verified | `SETTLEMENT_CONFIRMED` | Evidence linked to provider attempt | Eligible for authorized ledger posting |
| Ledger posted | `POSTED` | One canonical transaction + balanced journal | One financial effect |
| Reconciled | `RECONCILED` | Matching external evidence and internal entry | Close only under approved reconciliation policy |

## Idempotency responsibilities

- Browser owner scope: `(tenantId, userId, deviceId)`.
- Offline event identity: random `eventId`, immutable `eventHash`, event version and per-operation `idempotencyKey`.
- Server sync request: authenticated tenant/device/user context and a request-level idempotency reference.
- Financial instruction: canonical financial-intent/instruction/provider idempotency handled by the existing financial authority, not the browser queue.
- Provider callbacks: provider request/reference uniqueness and replay controls must be implemented by the actual adapter/domain service.
- Cross-channel: the same canonical financial operation reference must be reused by web, USSD and offline; same amount/member/date alone must never collapse distinct legitimate operations.

## Acceptance evidence still required

The supplied tests do not establish exactly-once financial effects across web, USSD and offline. Required database-backed scenarios include lost acknowledgement after commit, two devices submitting concurrently, duplicate callbacks, cross-channel replay, revoked consent/device, unknown provider outcome, reversal and reconciliation. No channel may produce a final settlement receipt without authoritative settlement and ledger evidence.
