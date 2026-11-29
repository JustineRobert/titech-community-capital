# SaaS Billing Test Report — 29 November 2026

## Executed native tests

| Suite | Result | Scope |
|---|---:|---|
| New SaaS billing foundation + migration verifier | 17 passed / 0 failed | Pure Node `node:test`; domain/flag/idempotency/money/tax/audit/migration-evidence contracts with injected fakes |
| Existing commercial unit suites | 55 passed / 0 failed | Node-native fee calculation, rule selection, assessment, usage and supporting commercial services; not real payments/settlement |
| Existing billing read API + dashboard route contracts | 10 passed / 0 failed | Six read-model unit tests plus four dashboard route-contract tests; not browser E2E |
| Organization/contact regression tests | 4 passed / 0 failed | Canonical company identity and contact configuration contracts |

## Blocked / not run

- Root runtime gate: blocked; Node 22.16.0/npm 10.9.2 do not meet declared Node >=24.15.0/npm >=11.
- Frontend Vite build: blocked; Vite dependency is not installed (`vite: not found`).
- Backend Jest, frontend Vitest, lint/Prettier dependency checks: not executable because project dependencies are not installed.
- MongoDB/Redis integration, migration verifier against a real DB, DB transactions/index checks, provider sandbox, real HTTP API, browser E2E, load tests and payment/ledger replay: not run; infrastructure/credentials not available.

## Interpretation

The focused unique test inventory is 86 passing cases: 17 new SaaS billing foundation/migration-verifier tests, 55 existing commercial unit tests, 10 existing billing read API/dashboard route-contract tests, and 4 organization/contact regression tests. The 6 read-model and 4 dashboard cases were also rerun individually; those reruns are not additional unique cases. These tests establish deterministic domain foundation and existing read-only contract behavior only. They do not prove a live commercial billing lifecycle or production readiness. The detailed command, exit-status ledger and raw outputs are in `../evidence/2026-11-29-saas-billing-remediation/`.
