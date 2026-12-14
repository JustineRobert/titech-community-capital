# Test and gate execution results — 15 December 2026

All listed commands were executed against the supplied archive's extracted source using Node `v22.16.0` / npm `10.9.2`. The repository requires Node `>=24.15.0` / npm `>=11`; therefore these native Node tests and static gates are useful source evidence but do not constitute a supported-runtime build.

## Passing tests and gates

| Command / suite | Result | Interpretation |
|---|---:|---|
| Faith Giving policy + route tests + donations contracts | **26 passed / 0 failed** | Native Node tests: campaign/pledge policies, public route contract, capability response and route middleware-order regression. |
| Chat availability tests | **4 passed / 0 failed** | Pure availability policy unit tests only. |
| Group + government-programme + inclusive-onboarding tests | **73 passed / 0 failed** | Existing native policy/contract suite; not a complete institution/browser E2E. |
| Navigation, Navbar, routes, Dashboard/group UI contracts | **35 passed / 0 failed** | Source/contract tests; not actual browser navigation. |
| Faith Giving contract gate | **PASS; 22 contracts, 8 required backend files present** | Static contract gate. |
| Financial static gate | **PASS; 12 canonical source files** | Static financial architecture contract; not a persisted balanced ledger test. |
| Official theme audit | **PASS** | 88 CSS files scanned; 17 Dashboard theme contracts; zero hardcoded official palette literals detected. |
| Organization profile gate | **14 checks PASS** | Shared identity/profile source contracts. |
| Official company contact gate | **9 checks PASS** | Official email/phone/WhatsApp/tagline and contact-source checks. |
| RBAC security gate | **PASS** | Static/policy gate only; not adversarial live API testing. |
| Zero-byte regression gate | **PASS** | 201 historical empty-file entries unchanged; no new unreviewed empty files. |
| Enterprise syntax gate | **PASS; 2,705 JS/TS-family files parsed** | Syntax parsing only; emitted a Node runtime warning. |

## Correctly blocked gates

| Command | Result | Reason |
|---|---|---|
| Chat production gate | **BLOCKED — 12 PASS / 2 BLOCKED** | Missing canonical Socket.IO Redis adapter configuration and absent executed two-user Playwright evidence. Non-zero exit is expected. |
| Supported runtime gate | **BLOCKED** | Node 22.16.0 and npm 10.9.2 are below the required Node >=24.15.0 and npm >=11. |

## Not run / not verified

- Clean `npm ci` or full package installation under the supported runtime.
- Frontend Vite production build and backend dependency-backed build.
- Full repository Jest/Vitest/Playwright `test:ci` run.
- Actual Express authenticated API integration for Faith Giving using MongoDB.
- MongoDB replica-set transaction tests for Faith Giving or Chat.
- Two Redis-connected Socket.IO backend instances and cross-instance delivery.
- Two-user/two-tenant authenticated browser E2E; mobile and dark/light visual run.
- Live deployed GET requests and environment-variable inspection on Render/Vercel.
- Live MTN/Airtel/provider, bank, payment settlement, insurer, refugee-partner or government-programme calls.
- Backup/restore and disaster-recovery test.
- Independent security review and legal/regulatory/partner/provider approvals.

Detailed stdout/stderr logs for the commands are included in `logs/`. Static gates are not presented as end-to-end proof.

