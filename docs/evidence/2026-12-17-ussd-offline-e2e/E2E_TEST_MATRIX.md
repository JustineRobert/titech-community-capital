# E2E test matrix

| ID | Scenario | Layer required | Current result | Release status |
|---|---|---|---|---|
| USSD-01 | Provider payload normalization / caller tenant fields discarded | Unit | PASS | Contract only |
| USSD-02 | E.164 validation and no network prefix inference | Unit | PASS | Contract only |
| USSD-03 | Provider registry method contract | Unit | PASS | Contract only |
| USSD-04 | Feature-filtered English menus and navigation | Unit | PASS | Contract only |
| USSD-05 | Real provider callback authentication/session continuity | Provider UAT | Not run | BLOCKED_EXTERNAL |
| OFF-01 | Owner tenant/user/device enforcement | Unit | PASS | Client helper only |
| OFF-02 | Immutable event hash and bounded JSON | Unit | PASS | Client helper only |
| OFF-03 | Prohibited field names rejected in browser outbox | Unit | PASS | Field-name guard only |
| OFF-04 | Prohibited field names rejected by server bypass attempt | Unit | PASS | Service unit only |
| OFF-05 | IndexedDB migration, reload and browser restart | Browser E2E | Not run | NOT_VERIFIED |
| OFF-06 | Real MongoDB/Redis durable idempotency and rollback | Integration | Not run | BLOCKED_ENVIRONMENT |
| OFF-07 | Device signature, revocation and sequence replay | Integration | Not run | NOT_VERIFIED |
| CROSS-01 | Web + USSD + offline duplicate operation creates one effect | Database/browser E2E | Not run | BLOCKED_ENVIRONMENT |
| CROSS-02 | Lost sync acknowledgement after commit is idempotent | Database/browser E2E | Not run | BLOCKED_ENVIRONMENT |
| CROSS-03 | Two devices concurrently submit same operation | Database E2E | Not run | BLOCKED_ENVIRONMENT |
| SEC-01 | Two-tenant/member access attacks | Adversarial integration/browser | Not run | NOT_VERIFIED |
| FIN-01 | Provider outcome unknown; no false receipt or posting | Provider/ledger integration | Not run | BLOCKED_EXTERNAL |
| FIN-02 | Settlement evidence, balanced journal and reconciliation | Provider/database integration | Not run | BLOCKED_EXTERNAL |

No browser test, database-backed E2E, provider UAT or production smoke is claimed by the passing unit/contract rows.
