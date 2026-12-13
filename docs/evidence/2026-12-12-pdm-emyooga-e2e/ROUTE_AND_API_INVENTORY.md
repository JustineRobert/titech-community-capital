# Route and API inventory

## Frontend

- Canonical route: `/programmes` in `frontend/src/routes/AppRoutes.jsx`.
- The route remains controlled by `VITE_GOVERNMENT_PROGRAMMES_ENABLED` and the existing authenticated application router.
- Programme selection uses URL query parameters: `?programme=PDM` and `?programme=EMYOOGA`.
- The navigation registry owns the single programme discovery entry; no second registry or router was introduced.

## Backend

- Canonical API base: `/api/v1/government-programmes`.
- Module route file: `backend/modules/government-programmes/governmentProgramme.routes.js`.
- Canonical mount: `backend/routes/index.js`.
- Route handlers use the existing `requirePermission(...)` pattern.
- Current route surface includes catalogue, summary, programme list/create, policy review/activation, organisation, beneficiary and application operations, application review and funding-request reference recording.

## Financial boundary

The current programme module records programme/application state and funding-request references. It does not initiate payment-provider operations, create ledger journals or mutate balances. A request reference is not proof of allocation, receipt, disbursement, settlement or reconciliation.

## Runtime qualification

The inventory is based on source inspection and source-contract checks. No HTTP server was started, no authenticated browser session was exercised, and no live database/API requests were made during this execution.
