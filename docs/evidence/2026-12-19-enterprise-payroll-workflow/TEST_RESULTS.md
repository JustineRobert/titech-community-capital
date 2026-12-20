# Executed test and gate results — 19 December 2026

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied organization record:** ERN 80049233029029 · titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200.  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com


## Selected native Node test suites

All commands below were executed against the extracted and modified archive using the available Node `v22.16.0` runtime. Results are captured in `logs/`.

| Command / suite | Pass | Fail | Skipped | Log |
|---|---:|---:|---:|---|
| `node --test scripts/payroll-workflow-contract.test.mjs` | 5 | 0 | 0 | [`payroll-workflow.log`](logs/payroll-workflow.log) |
| `node --test backend/tests/unit/platform/requestLocale.test.mjs scripts/i18n-core.test.mjs scripts/locale-preferences.test.mjs scripts/tests/chat-i18n-contract.test.mjs` | 37 | 0 | 0 | [`i18n-request-and-chat.log`](logs/i18n-request-and-chat.log) |
| `node --test backend/tests/unit/payroll/*.mjs` | 14 | 0 | 0 | [`payroll-native.log`](logs/payroll-native.log) |
| `node --test backend/tests/unit/edufinance/*.mjs frontend/src/pages/edufinance/__tests__/*.test.mjs` | 26 | 0 | 0 | [`edufinance-native.log`](logs/edufinance-native.log) |
| `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` | 34 | 0 | 0 | [`inclusive-onboarding.log`](logs/inclusive-onboarding.log) |
| `node --test backend/tests/unit/ubuntu-float/*.mjs backend/modules/ubuntu-float/tests/*.test.js` | 25 | 0 | 0 | [`ubuntu-float.log`](logs/ubuntu-float.log) |
| `node --test backend/tests/unit/groups/*.mjs frontend/src/pages/groupDashboardPresentation.test.mjs` | 34 | 0 | 0 | [`group-native.log`](logs/group-native.log) |
| **Total (selected suites)** | **175** | **0** | **0** | Seven logs above |

These are distinct tests counted across the seven selected suite invocations. They are not represented as all tests in the repository and do not replace the full backend Jest/frontend Vitest or complete `npm run test:ci` pipeline.

## Additional static/source gates

| Gate | Result | Evidence |
|---|---|---|
| `scripts/i18n-validation.mjs` | PASS, 37 checks; 773 resource keys per locale (`en`, `sw`, `fr`, `ar`). This establishes structural parity, not linguistic approval. | [`i18n-gate.log`](logs/i18n-gate.log) |
| Official theme audit | PASS; nine brand colours, 17 dashboard theme contracts, 96 CSS files scanned, zero hard-coded official palette literals in scanned non-brand CSS. | [`theme-gate.log`](logs/theme-gate.log) and `reports/official-theme-audit.json` |
| Organization profile | PASS, 14 checks. | [`organization-gate.log`](logs/organization-gate.log) |
| Official company contacts and tagline | PASS, 9 checks; 386 frontend files scanned. | [`contacts-gate.log`](logs/contacts-gate.log) |
| Financial static gate | PASS, 12 canonical financial files. | [`financial-gate.log`](logs/financial-gate.log) |
| RBAC security gate | PASS. | [`rbac-gate.log`](logs/rbac-gate.log) |
| Zero-byte regression gate | PASS; all 201 baseline zero-byte records unchanged, no new or changed/missing entries. | [`zero-byte-gate.log`](logs/zero-byte-gate.log) |
| Implementation gate | PASS. | `reports/titech-implementation-gate-2026-10-02.json` |
| Enterprise syntax gate | PASS; 2,718 JavaScript/TypeScript-family files parsed. | [`syntax-gate.log`](logs/syntax-gate.log) |

## Gates that correctly remain blocked

| Gate | Observed blocker | Evidence |
|---|---|---|
| Supported runtime | Node `22.16.0` and npm `10.9.2` are below required Node `>=24.15.0` and npm `>=11.0.0`. | [`runtime-contract.log`](logs/runtime-contract.log) |
| Backend build | ESM bootstrap import/build check fails because package `pino` is not installed in this environment. | [`backend-build.log`](logs/backend-build.log) |
| Frontend build | `vite: not found`; frontend dependencies were not installed. | [`frontend-build.log`](logs/frontend-build.log) |
| i18n production approval | `BLOCKED_HUMAN_REVIEW`: all 2,319 target entries lack current human approval; 795 critical/domain independent approvals and 183 legal approvals missing; no qualified reviewers, English approval or Arabic RTL acceptance; cross-locale browser E2E missing. | [`i18n-production.log`](logs/i18n-production.log) and `reports/i18n-human-review/2026-11-21-1146Z/qualified-human-review-gate.json` |
| Production approval | Blocked because protected approval evidence variables are missing. | [`production-approval.log`](logs/production-approval.log) |

## Interpretation

A source/static PASS means that the corresponding check passed against files in this local archive. It does not prove browser presentation, a mounted production route, database persistence, distributed execution, bank/mobile-money connectivity, real provider settlement, full business lifecycle completion or live deployment. No screenshot-based browser visual regression or Playwright E2E was run. No MongoDB/Redis replica-set integration was provisioned. No real financial entry or provider transfer was initiated.

