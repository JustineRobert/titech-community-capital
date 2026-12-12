# Release decision — 11 December 2026

**Classification: PARTIALLY REMEDIATED — NOT READY FOR PILOT OR PRODUCTION.**

## What changed

The government-programme application service now:

1. Enforces the declared application status-transition map for application submission, approval/rejection and funding-request recording.
2. Rechecks that the programme is still `ACTIVE` and its policy remains `VERIFIED` before approval and before recording a funding request.
3. Rechecks that the application's persisted policy reference and version still match the active programme policy snapshot.
4. Rechecks that the underlying household beneficiary or programme organisation remains verified within the same tenant and programme.
5. Rechecks approved amount bounds and the three mandatory stored reviewer attestations before recording a funding request.
6. Keeps funding request records non-posting; this service does not initiate provider payments or create ledger entries.

## Release gates

- **Internal source/unit readiness:** focused unit and static contract evidence PASS.
- **Database integration:** BLOCKED / NOT RUN; no MongoDB replica-set was available.
- **Browser E2E:** NOT RUN; no dependencies/browser runner were installed.
- **Full build:** BLOCKED by the missing `pino` dependency; runtime is also below the declared minimum.
- **CI:** partial preflight 512/512 pass; backend Jest is missing, so full CI is not green.
- **Render:** repository static contract PASS, live service configuration/log/health NOT VERIFIED.
- **Government programme approvals:** NOT VERIFIED; PDM/Emyooga feature flags remain disabled.
- **Financial execution:** NOT IMPLEMENTED in this programme module; no funding settlement or ledger posting is claimed.
- **Production:** `productionApproved=false`.

Do not enable programme features, ingest live beneficiary records, allocate public funds, initiate disbursements, claim government-system integration or declare a pilot operational on the basis of this change.
