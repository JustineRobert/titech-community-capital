# Verification result summary — 29 November 2026

| Command / suite | Outcome |
|---|---|
| `npm run test:bankconnect` | PASS — 19 tests |
| `npm run test:mindcare` | PASS — 10 tests |
| `npm run test:ci` Node-native pre-dependency chain | 375 pass, 0 fail, 0 skipped across 30 suites; command then BLOCKED at absent backend Jest dependency |
| `node scripts/enterprise-gate.mjs --syntax` | PASS — 2,638 executable JS/TS-family files parsed |
| `node scripts/official-theme-audit.mjs` | PASS — 84 non-brand CSS files and 9-color, light/dark theme contract |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node scripts/official-company-contact-gate.mjs` | PASS |
| `node scripts/financial-static-gate.mjs` | PASS — 12 canonical files |
| `node scripts/rbac-security-gate.mjs` | PASS |
| `node scripts/titech-implementation-gate.mjs` | PASS |
| `node scripts/titech-hosting-gate.mjs` | PASS |
| `node scripts/titech-enterprise-master-gate.mjs` | `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; 23 unresolved blockers |
| `node scripts/titech-critical-gates.mjs` | BLOCKED; eight P0/P1 blockers remain |
| `node scripts/production-approval-gate.mjs` | BLOCKED; protected production approval evidence absent |
| `npm run check:runtime` | BLOCKED; Node 22.16.0/npm 10.9.2 below Node >=24.15.0/npm >=11.0.0 |
| `npm run build:frontend` | BLOCKED; Vite dependency is not installed |

The raw output for each invocation is retained in `logs/`. A passing static gate does not replace a database-backed integration test, real browser journey, external provider test, legal approval or production operation.
