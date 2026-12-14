# TITech Community Capital — 14 December 2026 remediation evidence

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Release approval:** `productionApproved=false`

This bundle records an archive-local remediation of the user-supplied repository snapshot. It is not a Git commit, GitHub push, Render deployment, or production approval.

## Source provenance

- Uploaded archive: `titech-community-capital-main.zip`
- SHA-256: `09cc0bfab9f69aa8f457c11a421953ceb60a46b608aae6e772b8079d197ff55e`
- ZIP entries: 5325; regular files: 4591
- Empty files at archive baseline: 201
- `.git` metadata: absent
- Runtime observed: Node v22.16.0 / npm 10.9.2
- Required runtime: Node >=24.15.0 / npm >=11.0.0

## Implemented source changes

1. Government programme catalogue/capabilities/summary/list reads are no longer locked behind the operational write flag. The existing authentication, tenant-scoping and `programmes:read` authorization remain required. Operational mutations remain feature-gated; activation still has its separate external-approval gate.
2. Added the missing tenant-scoped `GET /api/transactions/export` route to the canonical savings read router. It requires `SAVINGS_VIEW`, honors filters, caps output at 5,000 records, rejects over-limit exports, produces CSV with spreadsheet-formula injection mitigation and does not mutate financial records.
3. Added focused source-contract and serializer regression tests and an explicit package test script.
4. Preserved all existing zero-byte paths and official brand/theme assets.

## Verification summary

- Focused tests: 19/19 pass.
- Government programme contract gate: 20/20 pass.
- Official theme audit: 24/24 pass; 88 CSS files, 17 dashboard theme contracts, zero hard-coded official palette occurrences.
- Official company contact gate: 9/9 pass.
- Organization profile gate: 14/14 pass.
- Render deployment contract static gate: 31/31 pass.
- Financial static gate: pass across 12 canonical files.
- RBAC static and security static gates: pass.
- Zero-byte regression gate: pass; 201 baseline files unchanged and no new unreviewed zero-byte files.
- Runtime gate: blocked by unsupported Node/npm.
- `npm run build`: blocked at backend ESM bootstrap import because dependency `pino` is not installed.

The source/contract tests are not HTTP/database/browser E2E tests. MongoDB, Redis, Vite/Jest, real payment-provider, settlement, backup/restore, and browser E2E verification were not performed.

## External verification

GitHub remote `main` SHA and Render dashboard settings/logs/deployed commit were not accessible. DNS resolution for the Render hostname failed from this execution environment; this is an access limitation and does not establish that the service is down. No push or deployment is claimed.

## Detailed documents

See `BASELINE_ASSESSMENT.md`, `ROOT_CAUSE_ANALYSIS.md`, `RENDER_CONFIGURATION.md`, `RUNTIME_COMPATIBILITY.md`, `DEPENDENCY_INSTALLATION.md`, `BUILD_VERIFICATION.md`, `STARTUP_VERIFICATION.md`, `HEALTH_READINESS_VERIFICATION.md`, `SECURITY_ASSESSMENT.md`, `FINANCIAL_INTEGRITY_RESULTS.md`, `ONBOARDING_VERIFICATION.md`, `UI_UX_VERIFICATION.md`, `BROWSER_E2E_RESULTS.md`, `TEST_RESULTS.md`, `CHANGED_FILES.md`, `ENVIRONMENT_VARIABLE_INVENTORY.md`, `KNOWN_LIMITATIONS.md` and `RELEASE_DECISION.md`.
