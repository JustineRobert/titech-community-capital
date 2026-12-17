# Ten-blocker register — 17 December 2026

| ID | Work package | Current status | Evidence / reason | Required closure evidence |
|---|---|---|---|---|
| B01 | Node.js 24.15.0 / npm 11 | BLOCKED | Host has Node 22.16.0/npm 10.9.2; runtime gate fails as expected | Clean supported environment output from local/CI/hosted builds |
| B02 | Pino, Vite and dependency installation | PARTIAL | Pino is in backend dependencies, Vite in frontend devDependencies, Jest in backend devDependencies; no node_modules install/build evidence | `npm ci` for all packages under supported runtime; `npm ls`; backend/frontend production build |
| B03 | Backend Jest and frontend CI | BLOCKED | Focused native suites pass, but full Jest/Vitest/lint/CI were not run | GitHub Actions run on exact commit with required backend/frontend suites and builds passing |
| B04 | Offline synchronization dependencies | PARTIAL | Focused outbox/privacy/offline contract tests pass 27/27; Compose and durable server synchronization not exercised | Actual Compose MongoDB/Redis/worker integration, device trust/signature, idempotency and browser offline E2E |
| B05 | Canonical USSD service and authorized adapters | PARTIAL | USSD source contract 10/10; no provider UAT, production allowlist or active financial feature | One mounted canonical service; provider contract and callback tests; authorized sandbox/network UAT |
| B06 | MongoDB/Redis and browser E2E | BLOCKED | Docker, DB, Redis and installed browser-test dependencies unavailable | Real isolated replica-set/Redis environment and Playwright E2E against real APIs |
| B07 | Cross-channel financial golden path | BLOCKED | Static financial gate passes 12 canonical files; no persisted end-to-end journal/settlement/reconciliation journey run | Synthetic two-channel idempotency, provider settlement evidence, balanced journals, statement and reconciliation assertions |
| B08 | Institutional onboarding / tenant isolation | BLOCKED | No live/staging onboarding workflow or adversarial two-tenant E2E performed | Maker-checker approval, tenant provisioning, member KYC/consent, account mapping and negative cross-tenant E2E |
| B09 | GitHub/Vercel/Render source identity | BLOCKED | ZIP has no `.git`; remote lookup and live container DNS failed; production deployment SHAs unavailable | GitHub default branch SHA, Vercel deployment ID/SHA, Render deployment ID/SHA and live smoke results |
| B10 | External provider/institution/regulatory/operational approvals | BLOCKED_EXTERNAL | No current provider credentials/UAT sign-off, signed pilot acceptance or independent legal/regulatory approvals in execution evidence | Documentary provider/partner approval, professional/regulatory determinations, operational owner and signed pilot acceptance |

## Separate operational feature boundaries

- `productionApproved=false` remains required.
- USSD payment actions stay disabled until provider, identity, callback and financial gates pass.
- Offline actions remain pending until server acceptance; local capture is not settlement.
- Payment providers remain sandbox/mock only unless a provider's production approval is evidenced.
- Insurer workflows cannot imply underwriting or distribution authority without the applicable insurer licence, appointment, product and regulatory evidence.
- Refugee/host-community workflows require verified legitimate institutional partners, purpose-specific consent and approved data handling.
