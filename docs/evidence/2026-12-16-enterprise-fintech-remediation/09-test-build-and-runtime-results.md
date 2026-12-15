# 09 — Test, build and runtime results

## Host prerequisites

| Dependency | Observed | Required | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11` | BLOCKED |
| Project dependencies | no `node_modules` in root/backend/frontend | deterministic install | BLOCKED |
| MongoDB | `127.0.0.1:27017` refused | test replica set | BLOCKED |
| Redis | `127.0.0.1:6379` refused | test Redis | BLOCKED |
| Backend | port `5000` not listening | running API | BLOCKED |
| Frontend | port `3000` not listening | running Vite app | BLOCKED |

## Executed commands and results

| Command/check | Result |
|---|---|
| `node --check` on changed backend source and new `.mjs` tests/scripts | PASS for all checked files |
| `node --test backend/tests/unit/chat/chatAvailability.test.mjs backend/tests/unit/platform/reportPolicy.test.mjs` | 6 passed, 0 failed |
| `node --test tests/unit/groups/group-wallet-policy.test.mjs tests/unit/groups/group-invitation-policy.test.mjs tests/unit/groups/group-contribution-capability.test.mjs` | 18 passed, 0 failed |
| `node scripts/official-theme-audit.mjs` | PASS, 25 checks |
| `node scripts/organization-profile-gate.mjs` | PASS, 14 checks |
| `node scripts/official-company-contact-gate.mjs` | PASS, 9 checks |
| `TITECH_I18N_RUN_ID=2026-12-16-chat-readiness node scripts/chat-production-gate.mjs` | BLOCKED, 17 PASS / 2 BLOCKED |
| `node scripts/titech-supported-runtime-gate.mjs` | BLOCKED, runtime below minimum |
| `npm run build` | backend syntax phase passed; ESM check stopped on missing package `pino` |
| `npm --prefix frontend run build` | BLOCKED, `vite: not found` |

## Interpreting the Chat gate

The two blocked source-readiness requirements are:

1. A production-appropriate Redis Socket.IO adapter and proof of distributed delivery across multiple backend processes.
2. Authenticated real two-user browser E2E proving message persistence, delivery, history recovery and authorization.

The Chat release flag remains server-controlled and disabled. Gate PASS counts are source checks, not a functional Chat release certification.

## Not executed

No authenticated API integration tests, refresh-token browser concurrency tests, real report queries, MongoDB replica-set transactions, Redis pub/sub delivery tests, Playwright/browser E2E, actual screenshots, external Airtel UAT, ledger posting, settlement, reconciliation, or deployed health checks were run.

Test totals above are kept separate by suite and are not represented as one independent aggregate coverage figure.
