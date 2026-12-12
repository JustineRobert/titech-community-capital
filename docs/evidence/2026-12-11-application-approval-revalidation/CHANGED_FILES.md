# Step-by-step changed-file discovery

This evidence compares the extracted input archive with the updated worktree. It is **not a Git diff** because the source ZIP has no `.git` directory.

## Discovery sequence

1. `backend/modules/government-programmes/governmentProgramme.policy.js` — inspect the existing declared application states and transitions; add a reusable guard that rejects unknown, skipped, reverse and terminal-state transitions.
2. `backend/modules/government-programmes/governmentProgramme.service.js` — use the transition guard on application submission, review and funding-request transitions; revalidate programme activation and policy version plus verified beneficiary/organisation status immediately before approval and before recording a funding request; revalidate stored attestations and approved amount.
3. `backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs` — add positive and negative tests for the explicit state-transition policy.
4. `scripts/government-programme-contract-gate.mjs` — add source guardrails that detect loss of current-policy/applicant revalidation, approval evidence checks and explicit transition policy use.
5. `TITECH_PLATFORM_TRUTH.md` and `docs/government-programmes/IMPLEMENTATION_GAP_REGISTER.md` — record the dated implementation increment and its evidence limits.
6. `docs/evidence/2026-12-11-application-approval-revalidation/` — add the baseline, exact changes, test results, release decision, final progress/change report and raw command logs.

## Changed implementation files

- `backend/modules/government-programmes/governmentProgramme.policy.js`
- `backend/modules/government-programmes/governmentProgramme.service.js`
- `backend/modules/government-programmes/tests/governmentProgramme.policy.test.mjs`
- `scripts/government-programme-contract-gate.mjs`

## Documentation and evidence files

- `TITECH_PLATFORM_TRUTH.md`
- `docs/government-programmes/IMPLEMENTATION_GAP_REGISTER.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/BASELINE.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/CHANGED_FILES.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/TEST_RESULTS.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/RELEASE_DECISION.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/README.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/FINAL_PROGRESS_AND_CHANGE_REPORT.md`
- `docs/evidence/2026-12-11-application-approval-revalidation/logs/verification-run.log`
- `docs/evidence/2026-12-11-application-approval-revalidation/logs/focused-final-rerun.log`
- machine-readable JSON evidence files in this folder.

## Intentionally unchanged

- No authentication, JWT, HttpOnly refresh-cookie, RBAC authority, tenant resolver or `titech-auth` BroadcastChannel implementation was replaced.
- No payment provider, financial transaction, ledger, group-account mapping, reconciliation, billing or settlement service was changed.
- No programme financial posting or disbursement capability was enabled.
- All government programme frontend/backend flags remain false in the supplied templates; `productionApproved=false` remains in force.
- No CSS, official logo, nine-colour palette, theme token, light/dark theme or dashboard contract was altered. The existing theme audit already reports complete semantic-token coverage for its audited CSS surface.
- No zero-byte baseline file was filled or deleted.
- No Git commit, push or deployment was created.

## SHA-256 inventory

See `changed-files.json` for the exact size and SHA-256 of every changed/new path in this evidence increment. The comparison baseline is the supplied ZIP archive; original Git-tracked status cannot be established.
