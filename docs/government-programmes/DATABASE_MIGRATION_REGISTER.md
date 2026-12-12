# Database Migration and Index Register

New Mongoose aggregates are defined in `backend/modules/government-programmes/models/`:

- `GovernmentProgramme` — unique `(tenantId, programmeCode)`.
- `ProgrammeOrganisation` — unique `(tenantId, programmeId, organisationReference)` plus tenant/program/status lookup.
- `ProgrammeBeneficiary` — unique `(tenantId, programmeId, subjectReference)` plus tenant/program/status lookup.
- `ProgrammeApplication` — unique tenant-scoped application reference plus tenant/program/status and applicant lookup indexes.

No production migration or index build was executed in this workspace. The schema defines indexes but does not prove they exist in an already-running database. Before staging deployment, inspect actual indexes, run the repository's approved index deployment process, verify duplicate/collision handling, test backups/restore, and record the exact migration output. Do not drop or mutate existing production collections as part of this source-only change.
