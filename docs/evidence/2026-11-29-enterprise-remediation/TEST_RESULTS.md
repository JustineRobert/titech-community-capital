# TITech Community Capital — test and verification results

**Execution date:** 29 November 2026  
**Source:** user-provided `titech-community-capital-main(2).zip`  
**Scope:** local source-level and dependency-free checks only

## Result summary

| Check | Result | Evidence |
|---|---|---|
| Root `npm run test:ci`, dependency-free stages | **PASS — 365/365 tests** across 30 native test-suite groups, zero failed | `logs/full-ci-rerun.log` |
| Backend Jest suite | **BLOCKED** after the native stages; `backend/node_modules/jest/bin/jest.js` is absent | `logs/full-ci-rerun.log` |
| New MindCare + navigation tests | **PASS — 18/18** | `logs/mindcare-navigation-tests.log` |
| Inclusive refugee/host-community and insurance unit tests | **PASS — 27/27** | `logs/inclusive-onboarding-tests.log` |
| Existing commercial billing/dashboard contract tests | **PASS — 10/10** | `logs/billing-tests.log` |
| Organization, contact and dashboard-brand tests | **PASS — 6/6** | `logs/identity-theme-tests.log` |
| Navbar discovery contract after update | **PASS — 3/3** | `logs/navbar-discovery-contract.log` |
| Repository syntax gate | **PASS — 2,635 JS/TS-family files parsed** | `logs/enterprise-syntax-gate.log` |
| Official theme audit | **PASS** | `logs/theme-audit.log` |
| Organization profile gate | **PASS** | `logs/organization-profile-gate.log` |
| Official company contact/tagline gate | **PASS** | `logs/official-company-contact-gate.log` |
| Financial static gate | **PASS — 12 canonical files checked** | `logs/financial-static-gate.log` |
| RBAC security gate | **PASS** | `logs/rbac-security-gate.log` |
| Commercial billing core gate | **PASS** | `logs/commercial-billing-core-gate.log` |
| Billing read contract gate | **PASS** | `logs/billing-read-contract-gate.log` |
| Implementation gate | **PASS** | `logs/implementation-gate.log` |
| Hosting gate | **PASS** | `logs/hosting-gate.log` |
| Critical-gate contract | **PASS as a gate-definition check; release status remains BLOCKED** | `logs/critical-gates.log` |
| Enterprise master gate | **PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN**; 23 unresolved blocking rows | `logs/enterprise-master-gate.log`, `../../../reports/titech-enterprise-master-gate.json` |
| Supported runtime gate | **BLOCKED** — Node 22.16.0 / npm 10.9.2; required Node >=24.15.0 / npm >=11.0.0 | `logs/runtime-gate.log` |
| Frontend production build | **BLOCKED** — Vite is not installed | `logs/frontend-build.log` |

The focused suites overlap with the 365 root-CI native tests; their counts are not additive.

## CI correction history

The first run of `npm run test:ci` identified one stale `navbar-discovery-contract` expected list after MindCare was added to public service discovery. The assertion and route check were updated in `scripts/tests/navbar-discovery-contract.test.mjs`; its focused suite passed 3/3. The subsequent root CI rerun passed all 365 dependency-free native tests and then stopped at the missing backend Jest dependency. The initial failed run is retained as `logs/full-ci-initial-before-navbar-contract-fix.log` for traceability.

## What these tests do not prove

These are local source, policy, static and Node-native contract tests. They do **not** prove a full production build, full backend Jest execution, service startup, authenticated multi-tenant browser journeys, actual MongoDB/Redis operation, provider payment or settlement, financial ledger posting/replay, live insurer decisioning or claims payouts, MindCare appointments/clinical care, telehealth, crisis response, independent penetration testing, backup restoration, or regulatory/partner approval.

## Release decision

`productionApproved=false`. Release remains **NOT READY** until the outstanding runtime, dependency installation, database/Redis integration, browser E2E, payment/ledger/reconciliation, storage/recovery, security, legal/regulatory, insurer/facility/clinical-partner and pilot evidence is completed and approved by the accountable parties.
