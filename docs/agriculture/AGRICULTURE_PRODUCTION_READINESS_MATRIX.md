# Agriculture Production Readiness Matrix — 30 November 2026

| Gate | Status | Required evidence |
|---|---|---|
| Supported Node/npm | BLOCKED | Node >=24.15.0 and npm >=11 |
| Clean install | BLOCKED | guarded `npm ci` on supported runtime |
| Frontend build | BLOCKED | Vite build (current: `vite: not found`) |
| Backend startup/health/readiness | NOT VERIFIED | real API process and dependency health |
| MongoDB replica-set transactions | NOT VERIFIED | test replica set, migration/index report |
| Redis connectivity/queues | NOT VERIFIED | live Redis integration and failure tests |
| Tenant isolation | SOURCE ONLY | adversarial tenant A/B API and browser tests |
| Agriculture API integration | NOT VERIFIED | DB-backed lifecycle tests |
| Browser E2E | NOT RUN | Playwright journeys and traces |
| Provider/sandbox settlement | BLOCKED | partner-authorized sandbox and signed outcome evidence |
| Ledger/reconciliation | NOT E2E VERIFIED | canonical journal proof and matched statement evidence |
| Data protection/regulatory review | OPEN | qualified jurisdiction-specific legal/compliance review |
| Refugee/host community partner authorization | OPEN | documented partner authority, safeguarding and consent |
| Insurer readiness | OPEN | verified insurer/licence, product approval, contract and lawful distribution model |
| Backup/restore / DR | NOT VERIFIED | tested restore, recovery point/time evidence |
| Formal production approval | NOT APPROVED | independent evidence review and authorized sign-off |

`productionApproved=false` remains required.
