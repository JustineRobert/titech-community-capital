# SACCO, VSLA, Chama, ROSCA, refugee/host and insurer onboarding — current status

## What exists and was verified

- Canonical active group API and route contracts are documented in `docs/evidence/sacco-vsla-onboarding/REPOSITORY_DISCOVERY.md`.
- Existing group model includes savings, investment, community, welfare, farmer group, cooperative, producer organization, VSLA, SACCO, Chama, ROSCA and mixed community group classifications.
- Group access/contribution policies pass 18 native tests, including fail-closed behavior when canonical account mapping is absent and tenant-scoped wallet visibility.
- `/inclusive-onboarding` is imported and mounted through the active React application route registry.
- Existing participant identity and refugee-serving partner workflows include alternate credential types, explicit identity states, review/appeal, partner verification and consent gates.
- Existing insurer workflow includes insurer profile/licence review and capability gates; an insurer profile or licence reference in TITech is not itself a verified licence or authority to underwrite.
- 33 targeted inclusive-onboarding tests passed.

## What remains incomplete or unverified

- `frontend/src/pages/onboarding/SaccoRegistration.jsx` is not mounted in `frontend/src/routes/AppRoutes.jsx` or the active app router. `OnboardingDashboard.jsx` is likewise not mounted.
- `backend/modules/onboarding/onboarding.routes.js` is not mounted by `backend/routes/index.js`; the presence of route/controller/service/model source does not make the lifecycle reachable through the active API.
- The legacy registration page's former browser `localStorage` draft persistence for institution, tax, representative and identity fields has been removed. A native contract test guards against its return. The page remains unmounted and needs an approved server-side draft flow before activation.
- There is no proven single, persistent institution due-diligence and controlled tenant-provisioning lifecycle across all institution types.
- Distinct production-ready VSLA share-out, Chama contribution cycle and ROSCA payout-rotation financial engines were not demonstrated.
- A unified group-to-canonical financial account map is not verified; contribution capability correctly remains fail-closed without it.
- No MongoDB-backed institutional/member onboarding journey, browser E2E, live provider settlement or full reconciliation was executed.
- No refugee-serving partner or insurer authorization, data-sharing agreement, insurer licence, underwriting authority or regulatory approval is created by the software tests.

## Engineering decision

Do not mount the legacy SACCO pages/routes solely to make a route visible. Before activation, consolidate the data contract with canonical tenant/RBAC/identity/consent services; remove sensitive browser-local draft persistence; validate backend route middleware and approval transitions; connect group account mapping to the canonical ledger; and prove the journey in a MongoDB replica-set and browser E2E environment. Keep real-money activity and external-partner operations disabled until appropriate evidence exists.
