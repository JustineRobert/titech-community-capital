# Agriculture Executed Tests — 30 November 2026

| Command | Result |
|---|---|
| `node --test scripts/tests/agriculture-dashboard-contract.test.mjs backend/tests/unit/agriculture/agriculture.domain.test.js` | PASS — 13 tests, 0 failures |
| `npm run test:agriculture-dashboard-contract` | PASS — 13 tests, 0 failures |
| `npm run validate:syntax` | PASS — repository syntax parser processed 2,644 JS/TS-family files |
| `npm run check:financial` | PASS — 12 canonical financial files |
| `npm run rbac:gate` | PASS |
| `npm run audit:theme` | PASS — all 9 palette values; 85 CSS files, zero hard-coded official palette occurrences |

The 13 focused tests comprise 9 existing Agriculture domain unit tests (exact money, allocation balance/determinism, currency and quantity precision) plus 4 new dashboard contracts (separate full totals, no missing-to-zero fallback, API-derived availability, no unsupported verified-architecture claim).

Not executed: MongoDB-backed Agriculture API integration, Redis runtime, browser Playwright, provider sandbox, callback signature replay, settlement-to-ledger, cash-flow reconciliation, migration/index execution or production backup/restore.
