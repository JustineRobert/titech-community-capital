# Implementation report — 9 December 2026 archive-local update

## Executive summary

A focused repository-side production deployment remediation was implemented against the uploaded ZIP. The root start/build commands, hosted Node version pin and safe dependency installer now have explicit production/hosted-build behavior. New deployment/install policy contract tests pass 8/8 across two commands (4 safe-installer policy tests and 4 deployment-contract tests). The official TITech identity/theme and existing financial/security architecture were preserved. A content-hash comparison against the uploaded ZIP found 10 modified existing files, 42 added files and no removals.

**This is not an end-to-end production completion.** The local toolchain is below the declared minimum, the complete build cannot finish because Vite is not installed, and Render/GitHub/Vercel control-plane evidence was unavailable. `productionApproved=false` remains mandatory.

## Identity and theme

The current source already contains the official product name `TITech Community Capital`, registered entity `TITECH CAPITAL - SMC LTD`, ERN `80049233029029`, official contacts, P.O. Box 601200 and active tagline `Community Finance. Stronger Together.` The frontend source audit confirms the active UI does not use `BUILD LESS. PROVE MORE.` as its tagline. The nine-colour brand contract, circular logo assets, semantic theme tokens and light/dark theme runtime passed the official theme audit (87 non-brand CSS files; 17 dashboard contracts). No palette or dashboard CSS was overwritten.

## Changes implemented

1. Corrected root `start` to `npm run start:backend`; preserved `dev` as `node scripts/dev.mjs`.
2. Corrected root `build` to run `build:backend` followed by `build:frontend`.
3. Added `.node-version` aligned with `.nvmrc` at `24.15.0`.
4. Extended the supported-runtime gate to require `.node-version` and `.nvmrc` to match.
5. Added an explicit Render-only hosted-build policy: `TITECH_HOSTED_BUILD=1` plus `RENDER=true` or `RENDER_SERVICE_ID` skips local process inspection only on Render’s isolated build worker. Generic and self-hosted CI markers do not qualify. Default/local mode continues to inspect ports and fail closed if process ownership cannot be established.
6. Added eight native tests for installer/deployment policy and wiring, and wired them into the beginning of `test:ci`.
7. Added Render configuration and evidence-bounded deployment documentation.

## Actual verification

- New safe-install policy tests: 4/4 passed.
- New deployment-contract tests: 4/4 passed.
- Combined new deployment/install policy coverage: 8/8 passed across two commands.
- Official theme audit: passed (87 CSS files, 17 dashboard theme contracts).
- Organization profile and contacts source gates: passed.
- Syntax gate: 2,680 executable JS/TS-family files parsed.
- Financial static gate: 12 canonical files passed.
- RBAC, implementation and hosting source gates: passed.
- Zero-byte regression gate: 201/201 baseline paths accounted for; zero unreviewed additions.
- Backend build validation: passed.
- Full root build: not passed; Vite executable absent, exit 127.

See `TEST_EVIDENCE.md` and raw logs for commands and results. Previously existing unit suites that were re-executed are reported individually; overlapping suites are not added together.

## Important unchanged workstreams

- SACCO registration and legacy onboarding route remain unmounted pending canonical consolidation; no new parallel onboarding was created.
- Member/group/savings/loan browser workflows remain not end-to-end proven.
- Financial ledger and Golden Money Path contract tests pass, but MongoDB transaction and live settlement evidence is absent.
- BankConnect remains evidence/statement-import functionality; no bank API partnership is claimed.
- MTN/Airtel settlement and production credentials were not accessed.
- Commercial billing remains incomplete for the full write-side invoice/collection/settlement lifecycle.
- No new frontend dashboard styling was required by the current theme audit; browser visual verification across every dashboard was not performed.

## Deployment status

A local reproduction of exit 127 was observed because Vite was not installed in the execution workspace. The full Render deployment incident cannot be closed without the complete Render log, command settings and actual commit SHA. The new Render document specifies the existing-service settings to verify/apply, but this execution did not make remote dashboard changes or trigger a deploy.

## Release decision

**NOT READY.** `productionApproved=false`. Implemented, tested, deployed, externally approved and commercially validated remain separate states. Only the archive-local source changes and the exact tests described above are claimed.
