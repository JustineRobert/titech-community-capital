# Programme Engine Architecture

## Integration pattern

`React AppRoutes` → canonical `frontend/src/services/api.js` → `/api/v1/government-programmes` → Express route registry → existing `authenticate` + `tenantAuthorization` → feature gate → route-specific `requirePermission` → programme controller → trusted tenant ObjectId resolver → programme service → strict Mongoose models → MongoDB transaction → existing audit service.

## Domain records

- `GovernmentProgramme`: one tenant-scoped PDM or Emyooga programme record, current policy reference, lifecycle and audit-oriented history.
- `ProgrammeOrganisation`: an associated PDM SACCO, enterprise group, cooperative, Emyooga association or Emyooga SACCO draft/review record.
- `ProgrammeBeneficiary`: a minimal reference to an existing TITech member, purpose-bound consent and verification lifecycle. It intentionally avoids duplicating high-risk identity data.
- `ProgrammeApplication`: PRF or Emyooga seed-capital request, UGX integer-minor amount, programme policy reference/version, evidence references and decision state.

## Financial boundary

This module is not a financial account, wallet, payment rail or ledger. Funding request state is a non-posting administrative reference. It cannot assert receipt of government funds. Canonical TITech finance/payment/reconciliation integration is a later gated workstream.

## Atomicity and tenancy

Write paths use `mongoose.startSession()` and `withTransaction`; audit events are written in the same transaction. If transaction support is not available, writes fail rather than silently falling back. All aggregate queries filter by the trusted tenant context. Compound indexes begin with `tenantId`.

## Roles and actions

`PROGRAMME_ADMIN`, `PROGRAMME_OFFICER`, `PROGRAMME_REVIEWER`, `PROGRAMME_ACTIVATION_AUTHORITY`, `PROGRAMME_AUDITOR` are granular role permission bundles. Tenant admin receives management/create/submit/read actions but not policy/application review or activation by default. Platform-admin authority remains the existing platform role, not a new auth system.

## Activation gates

`TITECH_GOVERNMENT_PROGRAMMES_ENABLED=false` disables backend routes. `VITE_GOVERNMENT_PROGRAMMES_ENABLED=false` hides navigation and redirects the page route. Programme activation has the independent `TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED=false` gate. That environment variable is a deliberate owner-controlled release switch, not a cryptographic validation of the authority document.
