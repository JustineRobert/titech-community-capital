# Test and verification results — 13 December 2026

All results below come from commands executed against the extracted uploaded archive after the code changes in this evidence package. Native Node tests and repository source/static gates are not browser E2E, database integration or production verification.

| Check | Result | Evidence / limitation |
|---|---:|---|
| Programme navigation + router + SACCO-unmounted regression tests | **14/14 passed** | `logs/programme-navigation-tests.log` |
| Government-programme unit tests | **21/21 passed** | `logs/government-programme-tests.log` |
| Government-programme source contract gate | **17/17 passed** | `logs/government-programme-contract-gate.log` |
| Render deployment contract tests | **6/6 passed** | `logs/render-contract-tests.log` |
| Render deployment static contract | **PASS** | `logs/render-deploy-contract-gate.log`; repository-side contract only, not live Render verification |
| Official theme audit | **PASS** | `logs/theme-audit.json`; 88 CSS files, zero hard-coded official palette occurrences, all 17 dashboard contracts present |
| Organization profile gate | **PASS** | `logs/organization-gate.json` |
| Official company contact gate | **PASS** | `logs/company-contact-gate.json` |
| Financial static gate | **PASS** | `logs/financial-static-gate.log`; 12 canonical financial files checked |
| RBAC security source gate | **PASS** | `logs/rbac-gate.log` |
| Zero-byte regression gate | **PASS** | `logs/zero-byte-gate.json`; 201 historical empty paths retained/classified, no new unreviewed path |
| Repository syntax gate | **PASS** | `logs/syntax-gate.log`; 2,697 JS/TS-family files parsed; warning notes runtime is below target |
| Supported runtime gate | **BLOCKED** | `logs/runtime-gate.log`; Node 22.16.0/npm 10.9.2 are below Node >=24.15.0/npm >=11 |
| Safe installer dry run | **BLOCKED** | `logs/safe-installer-runtime-block.log`; intentionally refuses unsupported runtime before installation |
| Frontend production build attempt | **FAILED / BLOCKED** | `logs/frontend-build-missing-vite.log`; `vite: not found`, exit status 127 because frontend dependencies are absent |
| Backend dependency installation / Jest | **NOT RUN** | No dependencies installed; the safe installer stopped at runtime validation |
| Authenticated browser E2E | **NOT RUN** | No running app or installed frontend dependencies; Chromium alone is insufficient |
| MongoDB replica-set integration / migrations | **NOT RUN** | No MongoDB test instance established |
| Redis integration / recovery | **NOT RUN** | No Redis test instance established |
| Provider sandbox / settlement | **NOT RUN / NOT AUTHORIZED** | No provider credentials or sandbox evidence supplied |
| Live Render deploy and HTTP smoke tests | **NOT RUN** | No authorized Render settings/log access; remote DNS lookup was unavailable |

## Interpretation

The focused source-level programme and navigation change passes its regression checks. The repository static/theme/security/financial contracts shown above pass. A production build is **not** verified: the environment is below the declared runtime requirement, dependencies are absent, and the Vite executable cannot be resolved. The local exit-127 reproduction confirms a missing Vite executable in this extracted environment; it does **not** establish the historical Render failure's exact command or root cause. Render logs/settings are still required for that conclusion.
