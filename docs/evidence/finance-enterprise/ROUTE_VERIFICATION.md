# Finance route verification matrix

| Route | Supplied archive baseline | Updated source | Available verification | Final classification |
|---|---|---|---|---|
| `/finance` | No registered parent/index route; breadcrumb target was unavailable. | Registered as authenticated, role-protected parent with `FinanceOverviewPage` index. | Route contract and navigation regression tests pass. | IMPLEMENTED AND SOURCE-CONTRACT TESTED; browser verification pending. |
| `/finance/billing-operations` | Existing flat route loaded, but parent breadcrumb was missing. | Registered as relative child `billing-operations` under `/finance`; existing `BillingDashboardPage` retained. | Nested route, role guard, billing dashboard and read-only contract tests pass. | IMPLEMENTED AND SOURCE-CONTRACT TESTED; browser/API runtime verification pending. |
| `/platform/billing` | Existing independent platform billing route. | Preserved as a sibling under the same existing finance-role route guard. | Existing contract tests pass. | PRESERVED; live runtime not tested. |
| `/settings/billing` | Existing tenant-admin route. | Preserved under its separate Tenant Admin role guard. | Existing contract tests pass. | PRESERVED; live runtime not tested. |

## Navigation journey expected after runtime deployment

`Dashboard → Finance → Finance Overview → Billing Operations → Finance Overview`

The route shape and navigation destination are statically verified. Direct URL entry, hard refresh, back/forward navigation, session expiry and real permission-denial responses still require browser/API E2E against a built and running application.
