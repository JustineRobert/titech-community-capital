# Baseline Assessment — 11 December 2026

## Source inspected

- Uploaded archive: `titech-community-capital-main.zip`.
- Archive entries: 5,221.
- Archive has root, backend and frontend package lockfiles.
- Archive does not contain `.git`; a local HEAD, remote `main` SHA, push or origin comparison cannot be reported.
- Runtime contract present in repository: Node.js `>=24.15.0`, npm `>=11.0.0`.
- Runtime available in this workspace at inspection: Node.js `v22.16.0`, npm `10.9.2`; no `node_modules` directory was present.

## PDM/Emyooga source baseline

A repository-wide source search found no active PDM or Emyooga implementation module or registered frontend route before this work. There were no canonical programme models, API controller/routes or dashboard for these programme families in the supplied snapshot.

## Existing authorities identified

- React/Vite/React Router: `frontend/src/routes/AppRoutes.jsx`, `frontend/src/main.jsx`.
- Navigation: `frontend/src/navigation/navigationRegistry.js`.
- API client: `frontend/src/services/api.js`.
- Express domain routes: `backend/routes/index.js`.
- Action-level authorization: `backend/middleware/platformPermissions.js`.
- Tenant ObjectId context: `backend/security/tenantObjectIdContext.js`.
- Audit: `backend/modules/audit/audit.service.js`.
- Consent: `backend/modules/consent/services/consentService.js`.
- Database: Mongoose models and transactions.
- Existing financial/payment/ledger/reconciliation authorities are not replaced by this module.

## Changes made

A first-stage programme foundation was added: programme registry, strict tenant-scoped programme/organisation/beneficiary/application models, policy validation and version references, transactional service operations with audit records, action-permission routes, feature gates, a responsive theme-token dashboard, programme navigation, unit tests and a source-contract gate.

## Important limitations

This is a ZIP snapshot, not a Git checkout. Render dashboard settings, deployment logs, live GitHub state, live database topology, Redis state, actual external partner API contracts, government authorization and current programme policy documents were not supplied as verifiable artifacts. No claims about those areas are made.
