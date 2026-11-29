# TITech Community Capital — file change discovery and traceability

**Date:** 29 November 2026  
**Baseline artifact:** `titech-community-capital-main(2).zip`  
**Baseline SHA-256:** `64421616b20ab4df4cf45e9d7ea543fbac416b0590fdb9edcc059189712865ae`  
**Baseline ZIP entries:** 4876  
**Baseline regular files:** 4194  
**Git metadata:** none present in the uploaded ZIP; branch/commit/working-tree equivalence cannot be determined.

## Discovery result

- Existing files modified: **10**.
- New files created: **41** (including this manifest; this self-referential file is intentionally omitted from the detailed added-file list below).
- Original archive files missing from the extracted repository: **0**.
- Existing files deleted: **0**. No existing source file was removed.
- Dependencies changed: **no**. No npm package was installed or added.

## Step-by-step folder discovery

| Folder / file | Action | What changed |
|---|---|---|
| `frontend/src/pages/mindcare/` | Added | Public information-only MindCare page and responsive theme-token CSS. |
| `frontend/src/routes/AppRoutes.jsx` | Modified | Registers `/mindcare` through the existing public route/layout. |
| `frontend/src/navigation/navigationRegistry.js` | Modified | Adds MindCare to the canonical Products & Services discovery registry. |
| `frontend/src/components/Navbar.jsx` | Modified | Reuses the existing HeartPulse icon registration; no new design system. |
| `backend/modules/mindcare/` | Added | Fail-closed capability/approval policy module; not a clinical API. |
| `backend/tests/unit/mindcare/` | Added | Unit coverage for MindCare capability gates. |
| `backend/.env.example` | Modified | Documents all capability flags defaulting to false. |
| `scripts/tests/` | Modified / added | Updates route/navigation contracts and adds MindCare discovery tests. |
| `docs/mindcare/` | Added | MindCare scope and release limitations. |
| `docs/evidence/2026-11-29-enterprise-remediation/` | Added | Change set, test results, execution/readiness reports and command logs. |
| `reports/` | Added by gate execution | Source-level gate outputs; these are execution reports, not external approvals. |
| Root `README.md`, `TITECH_PLATFORM_TRUTH.md`, `package.json` | Modified | Execution summary, current truth and native test registration. |

## Existing files modified

| File | Change | SHA-256 before | SHA-256 after |
|---|---|---|---|
| `README.md` | Adds the dated execution result, branding, scope, test and release-status summary. | `63cd93286cb9fc5d9592a6144508816a7eca86fd13e0e9d5a2b3bb8700b13daf` | `647bc0a7cb7d1995f39fe5e50448e2ed066126148290204e661d79231ac36def` |
| `TITECH_PLATFORM_TRUTH.md` | Adds current platform truth, MindCare, inclusive onboarding/insurance and billing readiness assessment. | `fb84b719e5e945f0dba6b92290fc2520d66e66ef9329f77063de94e8aac56c95` | `314eda03df198d8e1f1e536c7f23c44901afc5723d6e65204c9eafbaebdcacdf` |
| `backend/.env.example` | Adds disabled-by-default MindCare capability and independent approval environment flags. | `3aea4f8117d7957738e8dbfd986759dd8ec52bfe95887aeaabfcceef52252d99` | `e5c71b962b57a9082e8ddd045324b54febd9b6e57e7f2554a7204ae311d2962f` |
| `frontend/src/components/Navbar.jsx` | Maps the existing HeartPulse Lucide icon for the public service catalogue. | `5c44c0915c9d3088a317363b5a72d74d1e0ad96bc549fdfbbd8c6b5bcbda3756` | `7e9a466f443523bc02c10ceeb9ffa3c9e69a26fbb16a35323c5d0b7d123d6b7f` |
| `frontend/src/navigation/navigationRegistry.js` | Adds MindCare to canonical public service discovery, including adult refugee/host-community partner-led scope. | `98d33ec69daf5ea289905309614c82f375de6d98433b82b378ced633287eebef` | `dd49d4cc59aa466d23257cdb4f0146aa2518b50e9f1fafcceebddc4ba4e49e8b` |
| `frontend/src/routes/AppRoutes.jsx` | Registers public /mindcare in the existing React Router and public site layout. | `f42830372aec68551f867d75b778029d0d0614c08ee45191171500c58d106a5a` | `8c16982adce29e3e3545703039e1545abf8cb4d1ba7f18a24fb1cde06631dea5` |
| `package.json` | Adds test:mindcare and wires the native test into test:ci; does not add dependencies. | `cfff970711b08b98b9a325ae2840780bd591ee366d527917fe6c0f54320b805d` | `d4ec8ad1c55d0adbe630f5f996ebb3d60cc0c0018642c98c53fc1a74e294e24a` |
| `scripts/tests/navbar-discovery-contract.test.mjs` | Updates the canonical public-service expectation and asserts the MindCare route. | `16c25235ab7c4f59d5758548b6e5e4efc8a3cb0825ab3c98e692b89025805587` | `7f595f4ae36c40472ac4b42f23296c58f0fa29dc2f53eda998b1e8ee4cb3e6e6` |
| `scripts/tests/navigation-registry-contract.test.mjs` | Extends service catalogue contract for MindCare. | `24ab126eaf1c335e5be442a2ef03c974f625bea633c5db59f3c5c6358772d0c4` | `b8e5dc96066117f072cb54220ac8eddb34a9ac26f4f4c30bdabf9a8bf463e577` |
| `scripts/tests/navigation-routes-contract.test.mjs` | Extends route registration contract for MindCare. | `3287bf201f3a6030b9659331f38af70f2e7e86c1d1d8269149ac8069aff1b48c` | `f4a817a80a94e8857dd6342aab2a45e228ed77cda75418089580383ed4eedc19` |

## New implementation files

| File | Purpose | SHA-256 |
|---|---|---|
| `backend/modules/mindcare/mindcare.featureFlags.js` | Fail-closed policy gates for MindCare capabilities; explicitly cannot assert production approval. | `b22e3bccce1179a0abdd500083021ad01d7ff583c37b8fe338a14369ec66a2ce` |
| `backend/tests/unit/mindcare/mindcare.featureFlags.test.mjs` | Policy tests for disabled-by-default clinical, crisis, telehealth and minor-access capabilities. | `fdfeb4128a77f5a358b024e34790cf054f7d8204325d79e09a31298de5a43f2b` |
| `docs/mindcare/MINDCARE_IMPLEMENTATION_STATUS.md` | Scope, limitations, safety and external-approval gates for the MindCare discovery increment. | `60a0a118ba49f9b92ba77090458ac4380944edaf0822fbc02738033522ea85d6` |
| `frontend/src/pages/mindcare/MindCarePage.css` | Responsive public page styles consuming existing official TITech semantic theme tokens. | `f1733b5a5ddfa6cc7a0558fbd890307c9c319f04ba71ba3e51f67302cdf13734` |
| `frontend/src/pages/mindcare/MindCarePage.jsx` | Public informational MindCare page; no symptom form, health-data persistence or API request. | `378b5840f46b79acded99320a13f2bfa6a420b5b95193cbae8d6cb14f7220515` |
| `scripts/tests/mindcare-discovery-contract.test.mjs` | Tests public MindCare discovery, boundaries and token use. | `be5a6520b28630121d3c81eaccd4dbec7fd9261e0faf5eaa6b5755d5d52f3f24` |

## Other new evidence and gate-output files

These files preserve the actual outputs and supporting documentation generated during this run:

- `docs/evidence/2026-11-29-enterprise-remediation/CHANGESET.md`
- `docs/evidence/2026-11-29-enterprise-remediation/EXECUTION_REPORT.md`
- `docs/evidence/2026-11-29-enterprise-remediation/RELEASE_READINESS.md`
- `docs/evidence/2026-11-29-enterprise-remediation/TEST_RESULTS.md`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/billing-read-contract-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/billing-tests.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/commercial-billing-core-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/critical-gates.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/enterprise-master-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/enterprise-syntax-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/financial-static-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/frontend-build.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/full-ci-initial-before-navbar-contract-fix.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/full-ci-rerun.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/hosting-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/identity-theme-tests.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/implementation-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/inclusive-onboarding-tests.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/mindcare-navigation-tests.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/navbar-discovery-contract.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/official-company-contact-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/organization-profile-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/rbac-security-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/runtime-gate.log`
- `docs/evidence/2026-11-29-enterprise-remediation/logs/theme-audit.log`
- `docs/evidence/2026-11-29-master-gate-summary.md`
- `reports/evidence/golden-money-path-proof.json`
- `reports/official-company-contact-gate.json`
- `reports/official-theme-audit.json`
- `reports/rbac-security-gate.json`
- `reports/runtime-import-audit.json`
- `reports/titech-enterprise-master-gate.json`
- `reports/titech-hosting-gate.json`
- `reports/titech-implementation-gate-2026-10-02.json`

## Official brand contract retained

Product: **TITech Community Capital**  
Organization: **TITECH CAPITAL - SMC LTD**  
Tagline: **Community Finance. Stronger Together.**  
Official palette from `branding/TITECH_OFFICIAL_THEME.json`: deepBlue `#0030A0`; electricBlue `#0058D8`; brightBlue `#0066E8`; cyan `#00B8F8`; africaGreen `#008000`; limeGreen `#A8F000`; goldYellow `#F8D800`; navyInk `#082B67`; white `#FFFFFF`.  
Existing circular logo, centralized semantic theme tokens, and light/dark themes are retained. The official theme audit passes.

## Architecture preservation

The existing React/Vite/React Router, Express ESM, MongoDB/Mongoose, Redis `titech:` namespace, JWT/HttpOnly refresh-cookie authentication, canonical RBAC/tenancy, audit, payment orchestration, ledger, reconciliation and feature-flag authorities were not replaced. No duplicate Auth/Ledger/Dashboard V2 was introduced. No financial write service, insurer underwriting/coverage authority or clinical record/API was added.

## Integrity and limitations

The baseline archive is the comparison source; this report is not a Git diff. The SHA-256 table covers the 10 modified baseline files and six primary MindCare implementation files; this manifest does not print its own hash. It cannot identify upstream changes that may exist on the GitHub repository after the uploaded ZIP was created. No Git commit, push, merge, deployment, migration, external partner call or production approval was performed. The runtime/build/database/browser/payment/recovery/clinical approvals are tracked in `RELEASE_READINESS.md` and `TEST_RESULTS.md`.
