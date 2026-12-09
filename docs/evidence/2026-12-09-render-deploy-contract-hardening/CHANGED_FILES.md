# Changed files — 9 December 2026

**Source archive SHA-256:** `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`  
**Archive comment:** `334edb8b793333e9825587843e718f26b512b641` (not a verified Git commit)  
**Comparison method:** byte-level path/content comparison between the uploaded ZIP and the completed working tree.

**Summary:** 4432 original files; 4488 current files; 56 added; 10 modified; 0 removed.

## Step-by-step implementation and file changes

### 1. Render production build contract

| Path | Change | Reason / effect |
|---|---|---|
| `README.md` | Modified | Corrects documented runtime prerequisites to Node 24.15.0+ and npm 11+; prepends a dated evidence/status note. |
| `TITECH_IMPLEMENTATION_INVENTORY.md` | Modified | Prepends the dated, evidence-limited implementation status and outstanding verification boundaries. |
| `TITECH_PLATFORM_TRUTH.md` | Modified | Prepends the dated, evidence-limited remediation update while retaining historical content. |
| `TITech_EXECUTION_CHANGED_FILES.md` | Modified | Prepends the current archive-local change summary without discarding historical file records. |
| `TITech_EXECUTION_REPORT.md` | Modified | Prepends the dated execution findings and does not replace historical reports. |
| `backend/middleware/capabilityFeatureFlag.js` | Modified | Adds `retryable: false` to the existing fail-closed disabled capability error; does not enable Giving or bypass authorization. |
| `backend/modules/faith-community-giving/faithGiving.public.routes.test.js` | Modified | Adds regression assertion that disabled feature responses are non-retryable. |
| `backend/package.json` | Modified | Replaces a print-only build script with `npm run check:bootstrap` so syntax and ESM/bootstrap dependency resolution are actually checked. |
| `docs/deployment/RENDER_NODE_WEB_SERVICE_REMEDIATION.md` | Modified | Updates deployment instructions to reflect substantive backend build validation and verified candidate Render configuration. |
| `package.json` | Modified | Adds the Render deployment-contract static gate and focused tests to the established `check` and `test:ci` workflows; preserves the development launcher and production start split. |

### 2. New implementation and verification files

| Path | Purpose |
|---|---|
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/BASELINE_ASSESSMENT.md` | Records source archive provenance, runtime mismatch, lack of Git metadata/dependencies, original file count, zero-byte baseline and observed architecture. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/BROWSER_E2E_RESULTS.md` | Explicitly records that browser-based user journeys were not run because runtime/dependencies/application were unavailable. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/BUILD_VERIFICATION.md` | Records original Vite missing-executable reproduction, backend syntax pass, post-change build failure caused by missing pino, and unrun frontend build. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/CHANGED_FILES.md` | Human-readable step-by-step file-level change discovery, reasons, added evidence files and what remains unverified. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/DEPENDENCY_INSTALLATION.md` | Records three-lockfile installation architecture and the blocked installation status under the current unsupported runtime. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/ENVIRONMENT_VARIABLE_INVENTORY.md` | Classifies production secrets, feature flags, optional integrations and runtime settings without exposing secret values. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/FINANCIAL_INTEGRITY_RESULTS.md` | Records financial static checks while clearly marking database-backed ledger/payment/settlement/reconciliation E2E as not run. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/HEALTH_READINESS_VERIFICATION.md` | Documents canonical health/readiness routes and semantics, plus the missing live HTTP verification. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/KNOWN_LIMITATIONS.md` | Ranks remaining Render, runtime, onboarding, financial golden path, database, security and external authorization blockers. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/ONBOARDING_VERIFICATION.md` | Documents existing onboarding gaps and confirms no institution/tenant/member/group E2E was executed or falsely claimed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/README.md` | Executive evidence index, scope of implementation, actual test outcomes, deployment configuration recommendation and release limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/RELEASE_DECISION.md` | Records NOT READY and keeps productionApproved=false; distinguishes source-level hardening from deployment/pilot/production readiness. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/RENDER_CONFIGURATION.md` | Lists candidate Render root/build/start/runtime/health settings and the separate Vercel frontend topology, with live verification explicitly open. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/ROOT_CAUSE_ANALYSIS.md` | Separates reproduced local Vite exit-127 candidate from unconfirmed historical Render cause, and explains source-grounded Faith Giving 503 semantics. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/RUNTIME_COMPATIBILITY.md` | Documents required Node/npm and observed unsupported runtime, and why dependency installation was not attempted. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/SECURITY_ASSESSMENT.md` | Summarizes source-level safe install, feature gating, proxy restrictions, RBAC/financial gates and unperformed penetration/integration work. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/STARTUP_VERIFICATION.md` | Documents production versus development start command and the fact that local production startup was not run. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/TEST_RESULTS.md` | Lists executed commands and exact results, separates successful static/focused tests from blocked or unrun build, CI, DB and browser suites. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/UI_UX_VERIFICATION.md` | Records preservation and source audits of official brand palette, logo/theme tokens, CSS and dashboard theme contracts; visual E2E remains unrun. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/baseline.json` | Machine-readable archive provenance, counts and runtime snapshot. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/changed-files.json` | Machine-readable byte comparison of uploaded archive versus final working tree, including all added/modified/removed paths. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/backend-syntax-check.log` | Output of `npm --prefix backend run check:syntax` after the change; five backend entry/bootstrap files passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/company-contacts-tests-npm.log` | Output of `npm run test:company-contacts`; 1/1 official identity/contact regression test passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/contacts-audit.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/faith-giving-donations-npm.log` | Output of `npm run test:faith-giving-donations`; 4/4 frontend contract tests passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/faith-giving-frontend-contract.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/faith-giving-policy-npm.log` | Output of `npm run test:faith-giving`; 18/18 policy tests passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/faith-giving-policy-tests.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/faith-giving-route-tests.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/financial-static-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/hosting-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/npm-build.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/npm-check.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/organization-audit.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/rbac-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/render-contract-gate-npm.log` | Output of the root package script `npm run check:render-deploy-contract`; 32 checks passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/render-contract-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/render-contract-test-npm.log` | Output of `npm run test:render-deploy-contract`; 6/6 focused tests passed. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/render-contract-tests.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/root-test-ci.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/runtime-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/syntax-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/theme-audit.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/logs/zero-byte-gate.log` | Captured output of the named static audit, source gate or test command; see TEST_RESULTS.md for status and limitations. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/release-gates.json` | Machine-readable per-gate PASS/BLOCKED/NOT_RUN/NOT_VERIFIED/external-approval statuses; production approval remains false. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/render-deployment.json` | Full machine-readable 32-check Render contract result with remoteRenderSettingsVerified=false and liveDeploymentVerified=false. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/root-cause.json` | Machine-readable findings and confidence boundaries for Render exit 127 and Giving 503. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/test-results.json` | Machine-readable command/status/result ledger, including blocked and unrun commands; overlapping suites not added as unique tests. |
| `docs/evidence/2026-12-09-render-deploy-contract-hardening/zero-byte-inventory.json` | Machine-readable disposition counts for the 201 historical empty paths and no newly unreviewed empty files. |
| `reports/official-company-contact-gate.json` | Output of the organization/contact/tagline consistency source gate. |
| `reports/official-theme-audit.json` | Output of the nine-colour/light-dark theme and dashboard CSS contract audit. |
| `reports/rbac-security-gate.json` | Output of the existing RBAC source-level security gate. |
| `reports/titech-hosting-gate.json` | Output of the repository hosting/deployment contract gate. |
| `reports/titech-implementation-gate-2026-10-02.json` | Output emitted by the repository implementation gate; filename retains the gate's pre-existing historical naming convention. |
| `scripts/render-deploy-contract-gate.mjs` | Implements 32 dependency-free assertions over Node/npm requirements, lockfile/package alignment, install and production commands, hosted-build policy, dynamic HOST/PORT, health/readiness registration and Render/Vercel hosting separation. |
| `scripts/tests/render-deploy-contract-gate.test.mjs` | Six negative/positive tests exercise valid contract and deliberate configuration regressions (development start, no-op build, missing hosted opt-in, runtime/lock drift, port/readiness breakage). |

### 3. Removed files

**None.** No original archive files were removed.

### 4. Extraction-path normalization

The archive contains `frontend/public/images/independent Circular Seal.png` with a U+202F narrow no-break space. The extraction utility initially emitted an escaped `#U202f` pathname; it was restored to the exact original Unicode pathname. The image bytes match the archive. This is not counted as a content modification.

### 5. Important verification boundaries

- The ZIP has no `.git`; commit, branch, origin/main SHA, local working-tree status, push and ancestry cannot be asserted.
- No Render dashboard credentials or full Render build log were provided. Candidate Render settings are documented; live settings and deployed SHA were not changed or verified.
- The local execution runtime is Node 22.16.0/npm 10.9.2, below the repository requirement. No `npm ci` was attempted under the unsupported runtime.
- Missing installed dependencies block a successful complete build/test suite. The build failure is recorded rather than hidden.
- No MongoDB replica-set integration, Redis integration, browser E2E, live provider settlement, legal approval, insurer approval, pilot acceptance or production release was executed.
- `productionApproved=false` remains unchanged.
