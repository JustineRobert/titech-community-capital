# Platform gap register — current archive evidence

| Domain | Current evidence | Status in this execution | Required closure proof |
|---|---|---|---|
| Official company/contact identity | Shared profile-driven legal/contact surfaces; 7-check regression gate | PASS for scope implemented | Continue keeping external contact records approved/current |
| Brand / nine-colour theme | Static audit; 83 non-brand CSS files use shared tokens; logo reference passes | PASS at static-contract level | Browser screenshots and responsive/light-dark visual review |
| Full Node install/build | Node/npm below declared versions; no installed deps | BLOCKED | Clean install and build under Node 24.15+/npm 11+ |
| Frontend tests/build | Vite/Vitest absent | NOT TESTED | Run Vite build, Vitest and browser suite |
| Backend tests/build | Jest absent | NOT TESTED | Run complete Jest/service/integration suites |
| Database/Redis | MongoDB and Redis not listening | NOT TESTED | Isolated integration environment and real tenant/financial test data |
| Runtime import integrity | 208 missing local references across 2,112 backend files | PARTIAL | Resolve/triage imports and prove production-reachable graph |
| Tenant isolation | Static RBAC gate passes | PARTIAL | Database-backed two-tenant API, aggregation, cache, job, export and realtime tests |
| SACCO | Existing code and static financial gates only; no full sandbox E2E | PARTIAL | Complete contribution, governed loan, verified disbursement, repayment and close test |
| VSLA | No independent savings-cycle evidence | NOT TESTED | Open-to-share-out cycle with persisted books and reconciliation |
| Chama/rotating association | No independent rotation/payout E2E evidence | NOT TESTED | Contributions, rotation order, authorized payout, settlement and close |
| Cooperative | No independent cooperative lifecycle proof | NOT TESTED | Admission, shares, governance and financial statements E2E |
| Payments/providers | No MTN sandbox/live verification; MTN config missing | BLOCKED_EXTERNAL/NOT TESTED | Authorized provider credentials, sandbox transaction, callback verification and settlement evidence |
| Ledger/replay | Financial static gate passes; MongoDB/Redis replay unavailable | PARTIAL | Runtime balance, duplicate/replay, reversal and concurrency proof |
| Reconciliation | No populated statement/ledger matching run | NOT TESTED | Ingest evidence, match, resolve exception, agree ledger and period close |
| SaaS billing | 22 zero-byte commercial write-side source files; read dashboards/read model only | PARTIAL / major gap | Plan/subscription write, invoice, verified payment allocation, receipt, reconciliation and lifecycle tests |
| Referral | Existing pieces not shown as complete canonical lifecycle | PARTIAL | Route registration, tenant/RBAC persistence, attribution/qualification and browser E2E |
| TITechChat | Secure realtime acceptance not verified | PARTIAL | Authenticated API, persistence, realtime recipient delivery and tenant/channel isolation |
| Dashboard functionality | Static contracts exist; live backend data integration not broadly verified | PARTIAL | Role-by-role dashboard-to-business-flow API/browser E2E |
| Visual acceptance | Theme static audit only; no screenshots | NOT TESTED | Playwright visual regression at mobile/tablet/desktop and light/dark |
| Accessibility | No new browser/manual audit | NOT TESTED | Keyboard, screen-reader, contrast and WCAG 2.2 AA evidence |
| Security | Static RBAC pass; no independent assessment | PARTIAL | Automated dynamic tests + independent review and closure evidence |
| Monitoring / backup / restore / rollback | Runbooks exist; no actual restore/rollback drill | NOT TESTED | Execute restore, validate financial state, measure RPO/RTO, execute rollback |
| Refugee/host-community partner operations | No external institutional approvals or pilot records verified | BLOCKED_EXTERNAL | Partner authorization, safeguarding, consent/data processing, and institution acceptance |
| Insurance partner operations | No insurer authorization or policy issuance evidence | BLOCKED_EXTERNAL | Insurer contract/authorization and controlled quote/premium/policy/reconciliation test |
| Legal/regulatory/privacy | Company profile notes certificate not independently verified; legal review outstanding | BLOCKED_EXTERNAL | Qualified Uganda counsel/privacy review and applicable authorizations |
| Production release | Master gate has 23 open rows | BLOCKED | Close critical technical + operational + external partner/legal gates and record protected approval |

## Additional inventories requiring triage

- Repository truth report counts 232 zero-byte files.
- Test discovery reports 26 empty test files and 33 planned/non-executable specs.
- Billing subsystem contains 22 zero-byte commercial files.
- Brand literal audit warns about 1,575 non-official colour literals; they were not bulk-rewritten because literal semantics need component-by-component review.
