# Test and verification results

All commands below were actually executed from the extracted worktree. The logs are retained in `run-logs/`.

## Passed checks

| Command / suite | Actual result | Classification |
|---|---:|---|
| `npm run test:chat:readiness` | 3 passed, 0 failed | PASS — source contract regression tests |
| `npm run test:transaction-export` | 9 passed, 0 failed | PASS — serializer and route/source contracts |
| `npm run test:government-programmes` | 23 passed, 0 failed | PASS — programme policy/source tests |
| `npm run check:government-programmes` | 20/20 | PASS — contract gate |
| `npm run audit:theme` | 24 checks; 88 CSS files; 17 dashboards; 0 hard-coded official palette occurrences | PASS — static theme audit |
| `npm run audit:contacts` | 9/9; 379 frontend files scanned | PASS — organization/contact presentation contract |
| `npm run audit:organization` | 14 checks | PASS — organization profile contract |
| `npm run check:financial` | 12 canonical financial files checked | PASS — static financial gate |
| `npm run rbac:gate` | PASS | PASS — static RBAC/security gate |
| `npm run check:zero-byte` | 201/201 baseline entries retained; no new unreviewed zero-byte files | PASS — zero-byte regression gate |
| `npm run titech:implementation-gate` | PASS | PASS — implementation contract gate |
| `npm run validate:syntax` | 2,700 executable JS/TS-family files parsed | PASS — repository syntax gate |

## Blocked gates and build attempts

| Command / gate | Actual result | Classification |
|---|---|---|
| `node scripts/chat-production-gate.mjs` | 7 PASS, 2 BLOCKED | BLOCKED — missing Redis adapter and multi-user browser evidence |
| `npm run check:runtime` | Node `v22.16.0` / npm `10.9.2`, below repository minimum | BLOCKED — runtime contract |
| `npm --prefix frontend run build` | exit 127: `vite: not found` | BLOCKED — dependencies absent |
| `npm --prefix backend run build` | exit 1: `ERR_MODULE_NOT_FOUND` for `pino` | BLOCKED — dependencies absent |

## Not run / externally unverified

- Vite dev-server and browser rendering after the JSX rename.
- Frontend Vitest component suite (Vitest not installed).
- Backend Jest integration suites (backend dependencies/Jest not installed).
- MongoDB-backed persistence, replica-set transaction behavior and migrations.
- Redis adapter, multi-instance Socket.IO delivery and reconnect tests.
- Authenticated two-user Playwright test and two-tenant adversarial browser/API tests.
- Live `/api/v1/government-programmes/*` requests and authorized CSV download against a running backend.
- Render/Vercel deployed SHA, runtime logs, health/readiness or production behavior.
- Provider sandbox/settlement, backup/restore, independent penetration test and external approvals.

The Chat readiness gate's two blocked items are release blockers, not failed test assertions. The build failures reflect unavailable dependencies and the unsupported runtime in this executor; they do not prove a defect in the updated page source.
