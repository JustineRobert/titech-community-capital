# TITech PDM & Emyooga — 12 December 2026 execution baseline

## Scope and source identity

- Product: **TITech Community Capital**
- Registered entity display: **TITECH CAPITAL - SMC LTD.**
- Active tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Source supplied: `titech-community-capital-main.zip`
- Source ZIP SHA-256: `617953a07139527af8da8cb1a98517564f07cf63c45119b7be3d6e11367df20a`
- ZIP entries: 5,290
- Git metadata: absent; the extracted archive is not a Git checkout.
- Actual Git branch/HEAD/parent/upstream: **NOT ESTABLISHED**.
- Remote `main` SHA: **NOT ESTABLISHED**. `git ls-remote` could not resolve `github.com` in this environment.
- Local edits are archive-local. No commit, push, merge or deployment is claimed.

## Execution environment

| Item | Observed | Required / effect |
|---|---:|---|
| Node.js | 22.16.0 | Repository declares `>=24.15.0`; runtime gate blocked |
| npm | 10.9.2 | Repository declares `>=11.0.0`; runtime gate blocked |
| Root dependencies | Not installed | Clean install/build unavailable |
| Backend dependencies | Not installed | Backend Jest/integration unavailable |
| Frontend dependencies | Not installed | Vite build / component browser tests unavailable |
| MongoDB | No test replica set connected | Transactional DB integration not run |
| Redis | No test service connected | Cache/queue/recovery tests not run |
| Browser automation | Not installed | Browser E2E/screenshots not produced |
| External provider credentials | Not supplied | Provider sandbox/certification/settlement not tested |

## Observed programme architecture

| Capability | Evidence-backed source state | Verification classification |
|---|---|---|
| Programme backend module | `backend/modules/government-programmes/` contains policy, service, controller, routes and four Mongoose aggregates | SOURCE IMPLEMENTED |
| Canonical API mount | `backend/routes/index.js` mounts the existing module behind existing auth and tenant middleware | STATIC CONTRACT VERIFIED |
| Action RBAC | Programme routes declare action permissions and role bundles exist in `platformPermissions.js` | STATIC CONTRACT VERIFIED; runtime RBAC NOT RUN |
| Feature flags | Backend and frontend examples default programme flags to false; external approval gate is separate | STATIC CONTRACT VERIFIED |
| PDM/Emyooga domain | Policy catalogues, programme/organisation/beneficiary/application flows and validation exist | PARTIAL SOURCE IMPLEMENTATION |
| PDM seven pillars | Seven-item reference catalogue exists; all seven pillar-specific operational workflows are not evidenced | DOCUMENTED/CATALOGUED; FULL WORKFLOWS NOT IMPLEMENTED |
| Emyooga occupations | 18 reference categories exist; authoritative current programme source is not established | REFERENCE CATALOGUE ONLY |
| PRF / seed capital | Application and funding-request reference lifecycle exists | NON-POSTING ADMINISTRATIVE WORKFLOW |
| Ledger/payment integration | Programme service has no direct ledger/payment posting | FINANCIAL NON-POSTING BOUNDARY VERIFIED STATICALLY |
| Government/MSC/PDMIS/PBMIS | No approved live connector or external authority evidence established | NOT CONNECTED / EXTERNAL APPROVAL PENDING |
| Browser E2E | Not run | BLOCKED BY ENVIRONMENT |

## Priority baseline finding

PDM and Emyooga already share the canonical programme workspace at `/programmes`. The initial workspace allowed programme choice through registration fields and configured-record selection, so an unconfigured programme was not presented as a permanent first-class destination. It also rendered record-count labels using a `tablist` role without interactive tabs. This increment corrects discoverability and the related accessibility semantics without creating new programme engines, routes, auth systems or financial authorities.

## Production status

`productionApproved=false` remains mandatory. The programme feature flags remain disabled by default. The baseline does not establish a current remote Git SHA, a live deployment SHA, a functioning database-backed pilot, government authorization or production readiness.
