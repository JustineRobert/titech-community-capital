# Open blockers and external dependencies

| ID | Severity | Blocker | Owner role | Dependency | Closure evidence |
|---|---|---|---|---|---|
| B-01 | P0 | No `.git` checkout / remote tip identity from ZIP | Release engineer | Remote Git access | Verified branch, base SHA, PR and merge SHA |
| B-02 | P0 | Node/npm below declared runtime; dependencies absent | DevOps | Node 24.15+, npm 11, lockfile install | Reproducible clean install and complete builds/tests |
| B-03 | P0 | USSD `ussdChannelService` not wired and provider adapters absent | Backend/integration lead | Canonical identity/consent services, provider contract | Mounted service composition + real adapter contract tests |
| B-04 | P0 | No durable Redis-backed USSD sessions | Backend/DevOps | Redis and session design | Multi-instance session persistence/replay test |
| B-05 | P0 | No MTN/Airtel/aggregator UAT authorization or shortcode evidence | Partnerships | Provider/aggregator | Signed contract, shortcode, credentials, test SIM UAT |
| B-06 | P0 | Offline sync singleton remains `NOT_READY` without injected dependencies | Backend architect | Mongoose models, cursor, durable idempotency, device service, receipt/audit, transaction boundary, financial processor, reconciliation | Readiness `READY` and database-backed acceptance tests |
| B-07 | P0 | IndexedDB data is not encrypted; new field guard is not content inspection | Security/privacy | Reviewed local-data threat model and encryption/key decision | Approved policy plus storage/logout/device compromise tests |
| B-08 | P0 | No browser PWA/offline restart and two-device E2E | QA | Supported browser and services | Playwright traces/screenshots with DB evidence |
| B-09 | P0 | No cross-channel duplicate/lost-ack financial test | Financial systems | Canonical financial services and database replica set | Exactly one operation, transaction and balanced journal under concurrency |
| B-10 | P0 | No tenant/member adversarial database/browser E2E | AppSec | Two synthetic tenants | 0 unauthorized reads/writes/exports/events |
| B-11 | P1 | Dashboard themes not human visually verified | UX/accessibility | Browser matrix and reviewer | Desktop/tablet/mobile + light/dark + keyboard/contrast evidence |
| B-12 | P1 | Regulatory, privacy, telecom and financial-services role review outstanding | Compliance/legal | Qualified Uganda counsel and relevant authorities | Written role/applicability assessment and approvals |
| B-13 | P1 | Deployment SHAs/live readiness not verified | DevOps | Vercel/Render access | Both deployed SHAs and smoke/health/readiness evidence |

All P0 and external blockers keep production approval false.
