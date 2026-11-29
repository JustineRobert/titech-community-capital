# Stage 01C commercial billing cutover runbook — guarded status

**Status: NOT AUTHORIZED FOR LIVE CUTOVER.** This document is a safety contract, not a statement that migration has been executed.

## Preconditions

1. Use the repository-declared Node >=24.15.0 and npm >=11 runtime.
2. Confirm the intended database and approved maintenance window with the accountable operator.
3. Take and verify a restorable backup before any migration or index change.
4. Inspect the existing billing migration state and source/target collection counts.
5. Review data mappings and exception policy with the finance/data owner.
6. Run migration on a disposable replica-set test database and verify indexes, record counts, referential links and reconciliation.
7. Obtain explicit change approval. Never run destructive reset, drop, truncate or broad overwrite commands.

## Execution controls

- Run the existing approved migration script only after the above preconditions are met.
- Preserve legacy records; do not infer missing amounts, statuses or provider confirmations.
- Record migration ID, operator, start/end, counts, errors and reconciliation evidence.
- Run `npm run verify:saas-billing` only after the migration; it is read-only and expects a completed migration state plus canonical indexes and balanced reconciliation.
- A `COMPLETED_NO_SOURCE_DATA` result must be reported as no source billing records migrated.
- On any error, stop and use the approved recovery/rollback plan; do not continue with partial financial writes.

## Current evidence

The 29 November archive-local task did not run a database migration or cutover. No MongoDB URI/service was available, and the runtime was below Node >=24.15.0. No cutover, backup restore, live invoice issuance or production financial operation is claimed.
