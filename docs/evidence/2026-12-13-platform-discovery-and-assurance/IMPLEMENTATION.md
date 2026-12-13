# Implementation details

## Change objective

Make PDM and Emyooga discoverable to authorized staff without enabling operational programme actions, external disbursement or ledger posting.

## Changes applied

### 1. `frontend/src/navigation/navigationRegistry.js`

- Removed `VITE_GOVERNMENT_PROGRAMMES_ENABLED` from the `governmentProgrammes` navigation record.
- Retained the existing authenticated access boundary and role allowlist (`platform_admin`, `tenant_admin`, and the existing programme roles).
- Reworded the discovery description to say that programme workspace discovery is available while operational records/actions remain controlled by backend capability and authority checks.
- Because Dashboard, Platform Home, Navbar and AdminLayout derive their navigation from this canonical registry, authorized accounts now discover the directory through the existing shared route/menu system; no competing navigation registry was added.

### 2. `frontend/src/routes/AppRoutes.jsx`

- The authenticated `/programmes` route now always mounts the existing `GovernmentProgrammesPage`.
- Removed the Vite-flag redirect to `/dashboard` that previously made the directory undiscoverable while the operational feature was off.
- Added a code comment documenting the split between UI discovery and backend action authorization.

### 3. `scripts/tests/government-programme-discovery-contract.test.mjs`

- Replaced the previous assertion that required both frontend route and navigation to be feature-flagged.
- Added assertions that authorized navigation exposes the directory independently of the frontend feature flag, the route mounts the workspace directly, and backend routes still retain the server capability gate, read permission and disabled-state handling.

### 4. `scripts/government-programme-contract-gate.mjs`

- Updated the source gate to enforce the new separation: frontend discovery can be visible, but backend programme operations remain fail-closed behind the server capability flag.

## Intentionally unchanged

- `TITECH_GOVERNMENT_PROGRAMMES_ENABLED` remains false in environment examples.
- `TITECH_GOVERNMENT_PROGRAMMES_EXTERNAL_APPROVALS_VERIFIED` remains a separate activation gate.
- Backend action permissions, tenant authorization, policy provenance, consent checks and transactional persistence remain unchanged.
- The programme module does not initiate provider payments or create ledger postings.
- PDM seven-pillar operations, full Emyooga association/SACCO/member financial lifecycles and official government-system connectivity remain incomplete or externally gated.
- Legacy `SaccoRegistration.jsx`, `OnboardingDashboard.jsx` and the legacy `/onboarding/saccos` API were not mounted. Their previously identified security and canonical-integration dependencies remain unresolved.
- No CSS palette/theme redesign was performed because the uploaded archive passes its existing official theme audit; this preserves the existing brand tokens and avoids creating a competing theme system.
