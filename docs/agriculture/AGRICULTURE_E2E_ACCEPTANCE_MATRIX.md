# Agriculture E2E Acceptance Matrix

| Acceptance area | Source state | Evidence status |
|---|---|---|
| Institution registration/verification/activation | Existing institution and onboarding domains | NOT E2E VERIFIED |
| Refugee/host community participant onboarding | Identity onboarding and refugee-partner routes are mounted | PARTIAL SOURCE FOUNDATION; no partner/country validation E2E |
| Administrator provisioning | Existing auth/RBAC services | NOT E2E VERIFIED for Agriculture institution onboarding |
| Farmer/member/group relationship | canonical Member/Group reuse and validation | PARTIAL SOURCE FOUNDATION |
| Producer onboarding | create/submit/resubmit/review API paths | UNIT/source only |
| Farm registration and verification | API/service paths | SOURCE only |
| Production cycles and activities | API/service paths | SOURCE only |
| Buyer onboarding/review | API/service paths | SOURCE only |
| Offtake contract | API/service path and quantity domain | SOURCE only |
| Delivery submission/verification | API/service path, quantity guard and audit | SOURCE only |
| Settlement record | API/service path and exact allocation calculation | UNIT/source only |
| Provider settlement confirmation | fail-closed | BLOCKED by absent approved provider adapter/evidence |
| FinancialTransaction/ledger/reconciliation | canonical boundary imported, no full flow proof | NOT E2E VERIFIED |
| Cash-flow reporting | dashboard counts fixed; no full financial cash-flow dashboard proven | PARTIAL |
| Tenant isolation | canonical middleware + tenant filter in service | static/source only, adversarial runtime not run |
| Offline synchronization | metadata exists | PARTIAL, no full E2E |
| Backup/restore / production monitoring | broader platform infrastructure, not proven here | NOT VERIFIED |

Only the exact-money/allocation/quantity domain tests and the new dashboard source-contract tests pass in this increment.
