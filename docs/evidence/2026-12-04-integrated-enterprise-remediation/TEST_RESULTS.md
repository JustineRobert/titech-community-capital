# Test and verification results — 4 December 2026

Execution environment: Node.js `v22.16.0`; npm `10.9.2`. Required repository runtime: Node.js `>=24.15.0`; npm `>=11.0.0`.

## Root CI preflight

`npm run test:ci` executed the repository's native preflight groups: **404 passed, 0 failed across 33 groups**. The chain then stopped at `npm run test:backend:ci` because the backend Jest executable is absent. The frontend Vitest step was therefore not reached by this root command. This is a partial CI result, not a complete CI pass. See `logs/root-test-ci.log`.

## Passing tests and source gates

| Command | Result | Scope |
|---|---:|---|
| `npm run test:inclusive-onboarding` | **29/29 PASS** | Refugee/host-community identity, partner, insurer, consent, secure-document, offline contract and new partner transaction contracts. |
| `npm run test:financial:product-rules` | **5/5 PASS** | Existing financial recurrence and fixed-deposit policy tests. |
| `node --test scripts/tests/offline-outbox-owner.test.mjs` | **5/5 PASS** | Offline queue tenant/user/device ownership and integrity metadata. |
| `node --test backend/tests/unit/groups/group-contribution-capability.test.mjs backend/tests/unit/groups/group-creation-idempotency-migration.test.mjs backend/tests/unit/groups/group-invitation-policy.test.mjs backend/tests/unit/groups/group-membership-requests-contract.test.mjs backend/tests/unit/groups/group-wallet-policy.test.mjs` | **27/27 PASS** | Group contribution capability, migration/idempotency contract, invitation, membership request and group-wallet policy. |
| `npm run test:company-contacts` | **1/1 PASS** | Official contact/identity and active tagline contract. |
| **Unique native tests across listed suites** | **67 PASS, 0 FAIL** | Sum of the five non-overlapping suite invocations above; the two new partner tests are included in the 29-test inclusive suite. |
| `npm run validate:syntax` | **PASS — 2,655 files parsed** | Executable JS/TS-family syntax gate. It emits a warning that local Node is below the repository target. |
| `npm run check:enterprise-contracts` | **PASS — 11 contracts** | Enterprise control-plane contract checks. |
| `npm run titech:implementation-gate` | **PASS** | Canonical bootstrap compatibility and official nine-colour theme contract. |
| `npm run audit:theme` | **PASS** | All nine official colors; 87 non-brand frontend CSS files; no hard-coded official palette values. |
| `npm run audit:organization` | **PASS — 14 checks** | Product/legal identity, ERN provenance, postal-address limitation, shared profile and theme. |
| `npm run audit:contacts` | **PASS — 8 checks** | Shared official contacts and tagline; scanned 377 frontend source/config files. |
| `npm run rbac:gate` | **PASS** | Static RBAC security gate. |
| `npm run check:financial` | **PASS — 12 files** | Canonical financial static gate. |
| `npm run titech:critical-gates` | **Contract PASS; release BLOCKED** | Reports all eight P0/P1 release gates open and `productionApproved=false`. |

## Blocked or failed checks

| Command | Result | Actual reason |
|---|---:|---|
| `npm run check:runtime` | **BLOCKED / exit 1** | Node 22.16.0 is below >=24.15.0 and npm 10.9.2 is below >=11.0.0. |
| `npm run build:frontend` | **exit 127** | `vite: not found`; frontend dependencies are not installed. |
| `npm run test:backend:ci` | **exit 1** | `backend/node_modules/jest/bin/jest.js` is missing. |
| `npm run test:frontend:ci` | **exit 127** | `vitest: not found`; frontend dependencies are not installed. |
| `npm run production:approval-gate` | **BLOCKED / exit 1** | Missing protected `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE`, `TITECH_APPROVAL_EXPIRES_AT` evidence. |

Full command output is retained in `logs/`.

## Not run / not proven

- MongoDB replica-set transaction test for the newly changed partner registration/review.
- Clean dependency installation with supported Node/npm.
- Full backend Jest and frontend Vitest suites.
- Frontend production build or complete application runtime bootstrap.
- Live API health/readiness with MongoDB and Redis connected.
- Browser E2E, screenshots or cross-dashboard visual regression.
- Cross-tenant attack suite against a running application.
- Real participant identity validation, humanitarian partner authorization or insurer licence verification.
- Live insurer adapter, premium collection, claims payout or provider settlement.
- Zamara partner contract, technical sandbox, PensionConnect connector or three-way data reconciliation.
- Persisted institution due diligence/tenant provisioning, group-specific VSLA share-out / ROSCA / Chama flows and an authorized group pilot.
- Billing write-side subscription/invoice/payment lifecycle.
- Independent penetration test, production malware-scanner test, encrypted backup restore, DR drill, load test or measured RTO/RPO.
- Git commit, push, remote branch synchronization or production deployment.

No result is inferred from file presence, comments, test names, mocks, generated documentation or historical evidence.
