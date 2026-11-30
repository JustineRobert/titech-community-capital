# Agriculture Gap Register — 30 November 2026

| ID | Gap | Priority | Status / exit evidence |
|---|---|---:|---|
| AGR-001 | Real supported Node/npm install and clean dependency tree | P0 | BLOCKED: current runner below declared engines |
| AGR-002 | Agriculture backend API DB integration with Mongo replica set | P0 | NOT VERIFIED: no live MongoDB |
| AGR-003 | Browser E2E from participant onboarding through contract/delivery | P0 | NOT RUN: browser dependencies unavailable |
| AGR-004 | Provider adapter, signed callbacks, sandbox and settlement outcome verification | P0 | BLOCKED: `confirmSettlement` returns `AGRICULTURE_PROVIDER_OUTCOME_UNVERIFIED` |
| AGR-005 | Settlement → FinancialTransaction → double-entry ledger → receipt → outbox → reconciliation proof | P0 | NOT E2E VERIFIED |
| AGR-006 | Producer allocation approval and payout evidence | P1 | Allocation calculation unit-tested; approval/payout proof missing |
| AGR-007 | Central exception/reconciliation workflows | P1 | Partial; no full Agriculture browser verification |
| AGR-008 | Accurate full population KPIs | P1 | SOURCE-REMEDIATED with tenant `countDocuments`; DB runtime not verified |
| AGR-009 | Distinguish service availability from client network connectivity | P1 | SOURCE-REMEDIATED; API response status now used |
| AGR-010 | Server-side search/filter/pagination for all resource registries | P1 | Partial; list limit is bounded 1–200 but query/filter surface remains limited |
| AGR-011 | Complete offline sync conflict replay and deduplication | P1 | Metadata is present; full Agriculture handler/field E2E not proven |
| AGR-012 | Institutional onboarding and insurance partner hand-off verification | P1 | Related canonical modules exist; partner/licence/legal authorization not proven |
| AGR-013 | Cross-tenant adversarial tests and security review | P0 | Static RBAC gate only; runtime test not run |
| AGR-014 | Index/migration status for all Agriculture models | P0 | Schema source inspected; no live migration/index operation executed |
| AGR-015 | Country-specific legal, privacy, KYC/AML and agricultural compliance | P0 | Qualified review and country activation required |

No gap is closed by documentation alone. Resolve P0 blockers before production/pilot approval.
