# External Dependencies and Blockers

| Dependency / approval | State | Evidence needed |
|---|---|---|
| Node.js 24.15+ and npm 11+ runner | BLOCKED in this container | Run on supported CI/developer environment |
| Backend/frontend dependencies | NOT INSTALLED | Clean lockfile install and full test/build |
| MongoDB replica set | NOT AVAILABLE | DB migration/index/transaction/concurrency tests |
| Redis | NOT AVAILABLE | Redis session, lock, outage and recovery tests |
| Browser automation | NOT AVAILABLE | PWA, IndexedDB, offline/restart, two-user and visual E2E |
| Actual USSD provider contract | NOT PROVIDED | Signed/authoritative technical specification |
| Telecom shortcode / aggregator account | NOT PROVIDED | Provider/aggregator activation evidence |
| Telecom sandbox credentials | NOT PROVIDED | Authorized sandbox credentials and callback allowlisting |
| MTN/Airtel callback security | NOT VERIFIED | Provider-specific authentication/signature evidence and replay tests |
| Bank/payment provider integration | NOT VERIFIED | Contract, environment, credentials, callbacks and settlement evidence |
| Insurer licensing/partnership | NOT VERIFIED | Authoritative regulator/licence checks, signed agreements and integration consent |
| Institutional partner acceptance | NOT PROVIDED | Signed pilot scope, authorized signatories and acceptance records |
| Legal/regulatory/data protection approval | NOT PROVIDED | Independent counsel/regulator/DP review as applicable to each activity |
| Operational backup/restore/SLA | NOT VERIFIED | Completed restore drill, support/escalation and monitoring evidence |

No external dependency was simulated or marked approved by this execution. The source should remain fail-closed where a dependency is required for safe operation.
