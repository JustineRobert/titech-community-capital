# Test results

## Passed

| Check | Result |
|---|---:|
| Focused CSV + transaction export + programme discovery tests | 19/19 |
| Government programme contract gate | 20/20 |
| Official theme audit | 24/24 |
| Official company contact gate | 9/9 |
| Organization profile gate | 14/14 |
| Render deployment contract static gate | 31/31 |
| Financial static gate | PASS, 12 canonical files |
| RBAC security gate | PASS |
| Security static gate | PASS |
| Hosting gate | PASS, 7 checks |
| Implementation gate | PASS |
| Zero-byte regression gate | PASS, no new empty files |
| Changed backend source `node --check` | 4/4 |

## Blocked or failed

- Supported runtime gate: BLOCKED (Node 22.16.0/npm 10.9.2).
- `npm run build`: exits 1 because backend import validation cannot find dependency `pino`; Vite stage not reached.
- `npm ci`: not run under unsupported runtime.
- Full `npm test`/Jest and frontend/Vite tests: not run; dependencies are absent.
- Database/Redis/API/browser/payment/provider tests: not run.

See `test-results.json` and `../` execution log references in the archive root's dated evidence package. The logs included with this execution are summarized in the final report; no remote CI result is claimed.
