# Open blockers and acceptance limits

| Area | Current evidence | Remaining blocker / acceptance requirement |
|---|---|---|
| Supported runtime and installation | Repository engines are declared; local runtime check executed | Run on Node >=24.15.0/npm >=11, perform clean reproducible install and lockfile verification |
| Backend/frontend build | Backend build reaches ESM import and fails because `pino` is absent; frontend Vite is absent | Install correct dependencies on supported runtime, then pass full production builds |
| FraudLog encryption | New AES-256-GCM/HKDF helper has 7/7 tests; model already fails closed on missing helper | Configure the root secret in deployment secret manager; test actual Mongoose pre-save/read path, key rotation/recovery and production secret availability |
| Startup/readiness | Source contains direct DB readiness and canonical dependency readiness checks | Start actual backend with MongoDB and Redis; verify `/api/v1/health` and `/api/v1/ready` under healthy and failed dependency states |
| Logging diagnostics | 5 normalizer/redaction unit tests pass | Verify actual Pino logger runtime and startup path after dependency installation; inspect live structured logs for restarts/connection failures |
| Six-stage Stage 1: institution KYB | Institution profile and related source foundations exist | Authoritative jurisdiction/type KYB requirements, genuine registry/manual evidence, maker-checker decision, tenant provisioning and tenant-isolation E2E |
| Stage 2: group formation | Group foundations and policy contracts exist | Full distinct SACCO/VSLA/Chama/ROSCA/cooperative lifecycle, governance approval and persistence tests |
| Stage 3: member onboarding | Member/inclusion foundations exist | Invitation → registration → identity verification → granular consent → approval browser E2E and negative authorization tests |
| Stage 4: financial readiness | Static financial gate passes | Group policy approval, actual canonical group/account mapping, authorization matrix and server-side readiness blocking demonstrated |
| Stage 5: financial operations | Canonical financial source contracts exist | Contribution → provider instruction → verified outcome → settlement evidence → exactly-once balanced journal → reconciliation against authoritative statement |
| Stage 6: pilot and operations | Pilot/readiness source contracts exist | Persisted pilot lifecycle, monitoring/reporting/support/audit, institutional acceptance and controlled operating cycle |
| Tenant security | Static RBAC gate passes | Real authenticated, multi-tenant adversarial tests for IDOR, cross-tenant reads/writes, role escalation and document boundaries |
| Ledger and payment resilience | Existing tests/source and commercial-native tests exist | Ledger replay, failure/retry, provider timeouts/UNKNOWN, duplicate callbacks, delayed settlement, reversal and reconciliation recovery on integration infrastructure |
| MindCare | Source foundations and 10 source-contract tests pass | Verified facility/practitioner partners, purpose-based participant consent, confidentiality, case workflow, safeguarding, staffed crisis coverage, legal/clinical approval and protected payments |
| UbuntuFloat | Source foundations and 13 source-contract tests pass | Canonical provider-agent identity mapping, actual provider approval, float evidence, contracted lender integration, financing offer/disbursement/repayment and reconciliation |
| Localization | 790 keys per locale; structural checks pass | Qualified human review of sw/fr/ar; Arabic RTL visual accessibility; browser E2E across locales |
| Theme and visual UX | 25 theme checks, 17 dashboard contracts and 97 CSS files pass | Browser/device visual acceptance across all mounted dashboards; broader brand scan still flags 1,496 non-official colour literals for classification |
| Enterprise remediation | 5 PASS, 0 FAIL, 1 WARN | Resolve/contain CommonJS export seams across `.js` files before strict gate can exit 0 |
| Git provenance | ZIP has no `.git`; public page not sufficient to prove exact current tip | Obtain a Git clone/fetch or repository connector access and verify `origin/main`, local delta and ancestry |
| Deployment | Public frontend shell visible; no verified backend health/readiness | Verify exact Vercel/Render serving SHAs, deployed environment configuration, API health/readiness, auth and protected browser journeys |
| Legal and external authorizations | Organization details are owner-supplied; no registry/provider/insurer/partner determination is claimed | Independent legal/compliance review, statutory/regulator checks, institutional and insurer contracts, provider certification/credentials and controlled pilot sign-off |

**Release invariant:** `productionApproved=false`. The current package is not production-ready, not an E2E-verified operating platform and not pilot-accepted.
