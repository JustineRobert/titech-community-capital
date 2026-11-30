# Administration Resource Lifecycle Policies

These are preservation rules for any future administrative UI/API. They do not assert that every lifecycle operation is already implemented.

| Resource | Permitted policy | Prohibited shortcut |
|---|---|---|
| User account | Invite/create only through secure verified invitation; suspend/disable; reinstate through an explicit authorized workflow; close under privacy/retention policy | Plaintext password reset, direct secret display, unsupported hard DELETE |
| Member | Register/link to canonical person; suspend/withdraw/archive with membership history | Delete when contributions, loans, savings or ledger references exist |
| Institution/tenant | Draft, submit, review, approve, activate, suspend, reinstate, close/archive with reason and approvals | Delete tenant to solve an operational issue or trap funds |
| Group | Create/approve/activate/freeze/reinstate/close/archive; preserve officers and membership history | Delete group records or fabricate/reassign balances |
| Administrator assignment | Assign/revoke by canonical role service; preserve actor, target, scope and session-revocation history | Reassign privileged role without permission check or required independent approval |
| Role definition | Retire after resolving dependent assignments and migration plan | Delete a role still referenced by users or audit evidence |
| Approval record | Pending/approved/rejected/expired/cancelled with maker/checker and atomic transition | Self-approval, repeated conflicting decision, silent overwrite |
| Audit event | Append-oriented retention under approved legal and operational schedule | Ordinary update/delete through administrative CRUD |
| Financial transaction / ledger entry | Correction only by canonical reversal/adjustment/period-close service | Direct CRUD, hard delete, status spoofing or balance fabrication |
| Settlement evidence | Preserve original provider outcome, signature validation and references | Treat provider acceptance or delivery acceptance as cash settlement |

Every high-impact transition needs an actor, scope, reason, request/correlation ID, outcome, timestamp and audit reference. Implement optimistic concurrency/idempotency for retryable commands. Where MongoDB transactions are required, verify replica-set support before enabling the action.
