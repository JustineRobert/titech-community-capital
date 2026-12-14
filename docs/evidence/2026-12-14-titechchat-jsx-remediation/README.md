# TITechChat JSX remediation — evidence package

**Date:** 14 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

This archive-local increment resolves the reported Vite/OXC source-extension mismatch for the TITechChat page and adds a regression contract. It does **not** complete the Chat multi-instance or browser release gates.

## Files in this package

- `BASELINE_ASSESSMENT.md` — archive, remote, runtime and dependency baseline.
- `EXECUTION_REPORT.md` — implementation and release outcome.
- `STEP_BY_STEP_DISCOVERY.md` — repeatable investigation and file discovery.
- `CHANGED_FILES.md` / `CHANGED_FILES.csv` — archive-to-worktree delta.
- `TEST_RESULTS.md` — actual test/gate/build results.
- `CHAT_PRODUCTION_GATE.json` — exact gate result from this execution.
- `baseline.json` — machine-readable baseline.
- `run-logs/` — command output captured during verification.

## Source artifact

Input archive SHA-256: `0cda0e5e68f6d5c451e3da1b43a5c23d76025c31e2d4733028ed84cb24c827a7`. The ZIP has no `.git` directory. The remote `main` SHA could not be checked because the execution environment could not resolve `github.com`.

## Release decision

**PARTIALLY REMEDIATED — NOT READY.** Chat Redis distribution and two-user browser E2E remain blocked. `productionApproved=false`.
