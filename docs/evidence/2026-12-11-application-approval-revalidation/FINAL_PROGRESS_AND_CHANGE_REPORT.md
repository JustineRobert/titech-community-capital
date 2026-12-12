# TITech Community Capital — progress and changed-files report

**Assessment date:** 11 December 2026  
**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## 1. Executive outcome

**PARTIALLY REMEDIATED — NOT READY FOR PILOT OR PRODUCTION.**

This delivery applies a focused source-level hardening increment to the supplied archive's PDM/Emyooga programme application workflow. It does not claim that the full institutional onboarding, SACCO/VSLA/Chama/ROSCA/cooperative scope, PDM seven-pillar workflow, Emyooga end-to-end workflow, golden money path, or enterprise production-readiness programme is complete.

The supplied archive already contained a feature-gated Government Programmes foundation: backend programme routes/services/models, a protected React workspace, programme policy configuration and an initial source-level contract test suite. The feature remained gated. The work here reuses that existing domain rather than introducing a parallel programme engine or financial authority.

## 2. Source provenance and limitations

- Input: `titech-community-capital-main.zip`.
- Input archive SHA-256: `ceb13b16d632318f5f3af985cc25325045c8e8d4dce8f4478d35954b89c81fd4`.
- ZIP entries: 5,277; regular files extracted before this increment: 4,547.
- `.git` metadata is absent. This is an archive comparison, not a Git diff; branch, ancestry, clean working tree and local HEAD cannot be proven from it.
- Direct `git ls-remote` could not resolve `github.com` in the execution environment. The current remote `main` commit SHA is therefore **NOT VERIFIED**.
- A public GitHub Actions page view displayed CI run #124 and deployment run #148 failing on short SHA `e0ddbb2` on 10 December 2026. This is a historical workflow-page observation, not proof of the current remote HEAD or the complete failure root cause. Current GitHub records must be refreshed from an authenticated checkout.
- No Git commit, push, Render deployment or Vercel deployment was created.

## 3. What changed — implementation detail

### 3.1 Programme application policy

`backend/modules/government-programmes/governmentProgramme.policy.js`

- Added `assertProgrammeApplicationTransition(fromStatus, toStatus)`.
- Normalizes status values and rejects unknown state names.
- Enforces the existing declared transition graph, rejecting skipped, reverse and terminal-state transitions.
- Returns the normalized source and destination states for consistent history records.

### 3.2 Programme application service

`backend/modules/government-programmes/governmentProgramme.service.js`

- Added an approval-time and funding-request-time eligibility snapshot revalidation helper.
- Rechecks that the programme remains `ACTIVE` and its policy remains `VERIFIED`.
- Rechecks that the application's policy reference and version still match the active programme policy snapshot.
- For household applicants, rechecks a `VERIFIED` beneficiary scoped to the same tenant and programme.
- For organisation applicants, rechecks a `VERIFIED` organisation scoped to the same tenant and programme; also checks enterprise-group and Emyooga applicant-type alignment.
- Routes submission, approval/rejection and funding-request transitions through the declared state-transition guard.
- Before recording a funding request, rechecks the `VERIFIED` eligibility state, approved amount bounds and the three mandatory stored review attestations.
- Preserves separation-of-duties checks already present in the service.
- Keeps the operation non-posting. The programme service records a funding-request reference and audit event, but does not initiate a provider payment, assert that funds were received, create a `FinancialTransaction` or post a ledger journal.

### 3.3 Tests and contract gate

`backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs`

- Added tests for permitted forward transitions.
- Added tests for invalid, skipped, reverse and terminal-state transitions.

`scripts/government-programme-contract-gate.mjs`

- Added source-level guardrails for active/current policy revalidation, applicant verification, stored approval evidence and consistent transition-map use.

## 4. Folder-by-folder change discovery

| Folder / path | Change | Why it matters |
|---|---|---|
| `backend/modules/government-programmes/` | Updated policy and service | Hardens the existing PDM/Emyooga application approval/funding-request path without adding a second engine. |
| `backend/modules/government-programmes/tests/` | Added transition tests | Executes the allowed/denied state-transition policy. |
| `scripts/` | Strengthened programme source-contract gate | Detects regression in the revalidation/transition safeguards. |
| Repository root `TITECH_PLATFORM_TRUTH.md` | Added dated progress and evidence statement | Records what changed and what remains unproven in the canonical truth file. |
| `docs/government-programmes/` | Updated implementation gap register | Keeps unresolved programme and integration blockers explicit. |
| `docs/evidence/2026-12-11-application-approval-revalidation/` | Added baseline, test, release, changed-file and raw-log evidence | Makes the archive-local change auditable and reproducible. |

The four changed implementation/test files are:

1. `backend/modules/government-programmes/governmentProgramme.policy.js`
2. `backend/modules/government-programmes/governmentProgramme.service.js`
3. `backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs`
4. `scripts/government-programme-contract-gate.mjs`

The evidence subfolder contains `BASELINE.md`, `CHANGED_FILES.md`, `TEST_RESULTS.md`, `RELEASE_DECISION.md`, this report, `README.md`, machine-readable JSON, and raw command logs.

## 5. Identity and design-system progress

The uploaded source already passes the repository's official identity and contact checks. The verified values were preserved:

- Product: **TITech Community Capital**.
- Registered entity: **TITECH CAPITAL - SMC LTD.**.
- ERN: **80049233029029**.
- Email: **titechcapital@gmail.com**.
- Telephone / WhatsApp: **+256782397907** and **+256772123546**.
- Postal correspondence: **P.O. Box 601200** (not asserted to be a physical or registered-office address).
- Tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**

The active source does not use `BUILD LESS. PROVE MORE.` as the product tagline.

The existing official nine-colour palette and theme architecture were retained, not replaced:

- `#0030A0` — deep blue
- `#0058D8` — electric blue
- `#0066E8` — bright blue
- `#00B8F8` — cyan
- `#008000` — Africa green
- `#A8F000` — lime green
- `#F8D800` — gold yellow
- `#082B67` — navy ink
- `#FFFFFF` — white

The static theme audit passed across 88 non-brand CSS files and 17 dashboard theme contracts, with nine palette values and light/dark theme contracts. There are 91 CSS files in the frontend in total. No CSS or theme files were changed because the supplied source's static theme gate already passed. **This is not a browser visual certification**: screenshot-based checks, interactive component rendering, keyboard testing and visual regression were not run in this environment.

## 6. Verification actually executed

| Check | Result |
|---|---:|
| Government-programme unit tests | 13 passed / 0 failed / 0 skipped |
| Government-programme source contract | 17/17 passed |
| Changed executable-file syntax checks | 4/4 passed |
| Render deployment contract tests | 6 passed / 0 failed / 0 skipped |
| Navigation/group regression tests | 35 passed / 0 failed / 0 skipped |
| Official theme audit | PASS — 88 CSS / 17 dashboard contracts / 9 palette colours |
| Organization profile gate | PASS |
| Official company contacts/tagline gate | PASS |
| Hosting static gate | PASS |
| RBAC static gate | PASS |
| Repository syntax gate | PASS — 2,696 JS/TS-family files |
| Zero-byte regression gate | PASS — 201 baseline empty files unchanged; no new empty files |

`npm run test:ci` executed 512 passing TAP test executions across 39 pre-backend-Jest test blocks (512 passed, zero failed, zero skipped), then stopped because `backend/node_modules/jest/bin/jest.js` was missing. The full CI chain is therefore **not green**.

## 7. Build, runtime and deployment limitations

- Available runtime: Node `22.16.0`, npm `10.9.2`.
- Repository requirement: Node `>=24.15.0`, npm `>=11.0.0`.
- `npm run check:runtime`: BLOCKED by the runtime mismatch.
- Clean `npm ci`: NOT RUN; the installed runtime does not satisfy the repository contract and the workspace does not contain installed project dependencies.
- `npm run build`: BLOCKED after backend syntax validation because the backend bootstrap cannot resolve the missing `pino` package. The frontend Vite build was not reached.
- Backend Jest: NOT RUN because its executable is absent.
- MongoDB replica-set integration, Redis, browser E2E, two-tenant adversarial API testing, provider sandbox, real settlement, ledger and reconciliation: NOT RUN / NOT VERIFIED.
- Render dashboard settings, deploy logs, deployed commit and live health/readiness endpoints: NOT VERIFIED.

The repository's static Render command contract passes. The source contract describes `npm start` delegating to the backend production start script, with development kept separate. That does not prove the live Render service is configured to use the expected command or that the latest deployment is healthy.

## 8. Remaining priority blockers

1. Re-run from an authenticated Git checkout and record the actual remote `main` SHA and worktree state.
2. Use the required Node/npm versions, perform a clean install and run the complete backend/frontend CI and production builds.
3. Run the application service against a transaction-capable MongoDB replica set and Redis; verify session/rollback behaviour and data isolation with two independent tenants.
4. Complete consent and canonical member/organisation relationships and verify the institution/SACCO onboarding path.
5. Implement and test complete PDM pillar and PRF workflows, Emyooga association/SACCO governance and seed-capital workflows using current official policy documents.
6. Integrate only canonical group financial-account mapping, provider execution, settlement evidence, FinancialTransaction, double-entry ledger, receipts, reconciliation and compensating reversals. These are not delivered by this change.
7. Complete authenticated browser E2E, mobile/tablet/desktop screenshots, both theme modes, accessibility and localization checks.
8. Obtain and document approved government-system interfaces, programme authority, financial-provider agreements, applicable legal/regulatory/privacy reviews and independent security evidence.
9. Verify Render settings, deployment logs, health/readiness and recovery procedures against the exact deployed commit.

## 9. Release decision

- **Source/unit hardening:** PASS for the focused change.
- **Database-backed integration:** BLOCKED / NOT RUN.
- **Browser E2E:** NOT RUN.
- **Complete CI/build:** BLOCKED.
- **Controlled sandbox pilot:** NOT APPROVED.
- **Production authorization:** NOT APPROVED.

Keep the programme feature flags disabled until the required gates are evidenced. Keep `productionApproved=false`. No government endorsement, regulatory licence, partner agreement, live payment, provider settlement or production deployment is claimed.

**TITech Community Capital — Community Finance. Stronger Together.**  
**FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
