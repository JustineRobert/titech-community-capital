# TITech Community Capital — 19 December 2026 platform implementation increment

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; independent registry authentication not performed)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contact:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com

## Executive verdict

**PARTIALLY COMPLETED — BLOCKED. `productionApproved=false`.** This archive-local source increment improves the shared locale request path, closes the missing TITechChat translation-resource keys, adds a Payroll namespace for English/Kiswahili/French/Arabic and localizes the existing Payroll workspace. It does not complete the requested enterprise EduFinance or payroll money paths, does not establish live bank/mobile-money integrations, does not verify the production deployments, and does not make the platform production-ready.

The supplied ZIP is a source snapshot without `.git`. Its ZIP comment is the full SHA `15c875f3398daa40d2b6b69f2be26699b1719cac`; GitHub's public commit permalink resolves to commit `15c875f` with message `feat(platform): advance enterprise EduFinance, payroll and UbuntuFloat`. This identifies the uploaded baseline commit. It does **not** independently prove that this commit is still the latest remote `main` tip. No local branch, HEAD, ancestry, or clean/dirty Git status can be read from an archive without `.git` metadata.

## Implemented in this increment

1. Extended the existing `backend/utils/localePreferences.js` contract with quality-weighted `Accept-Language` parsing, a strict four-locale allowlist, and request-locale precedence: explicit `x-titech-locale`, authenticated profile preference, `Accept-Language`, then English.
2. Added `backend/middleware/requestLocale.js`; it exposes the resolved locale on the request, places the initial value in `res.locals`, emits `Content-Language`, and varies responses by `Accept-Language`. It is presentation context only and does not authenticate, select tenants, grant permissions or alter financial state.
3. Mounted the locale middleware once in the canonical `backend/routes/index.js` API registry before existing API routes. Existing route-owned authentication, tenant and RBAC middleware remain intact.
4. Updated both canonical Axios clients in `frontend/src/services/api.js` so business requests and authentication requests carry the active allowlisted document locale in `Accept-Language` and `x-titech-locale`.
5. Added `payroll.json` resource files for `en`, `sw`, `fr` and `ar`; registered the namespace in the existing `frontend/src/i18n/resources.js`; and wired the existing `frontend/src/pages/Payroll.jsx` to the existing `useI18n` provider. Visible workspace labels, status labels, loading/empty/forbidden states, actions, notices and local number presentation use the canonical resources. Canonical event/status identifiers, backend errors and money values are not rewritten.
6. Added missing common translation strings used by the TITechChat availability component and its existing contract tests across all four locales.
7. Added focused request-locale unit/contract tests; expanded the existing i18n namespace test for Payroll and added a check that visible Payroll translation references exist in every draft locale.
8. Produced current-run test logs and gates in this evidence directory.

## Baseline capability truth retained

### EduFinance

The existing implementation is authenticated parent/guardian application intake with purpose-specific school disclosure consent, applicant-bound consent checks, idempotent submission and applicant-only retrieval. It uses UGX integer amounts and is not a loan approval or payment instruction. The school/campus verification, bank-account ownership, authoritative invoice validation, lender onboarding and product catalogue, underwriting decision, offer, agreement, school-directed disbursement, verified settlement, school receipt, repayment servicing and lender/provider/school three-way reconciliation are **not implemented or not proven**. No EduFinance application-to-school-receipt money path was performed in this increment.

### Enterprise Payroll

The repository already contains employer/employee and payroll batch models, upload, approval, processing, provider-gateway/financial-gateway boundaries, reports, webhook contracts and reconciliation surfaces. This increment localizes the existing screen; it does not supply the missing complete employer KYB/tenant provisioning lifecycle, employee bulk onboarding and beneficiary ownership verification, immutable tariff/fee quote, funding verification, new production provider adapters, actual provider settlement evidence or complete two-employer browser E2E. Existing provider simulator and webhook test routes are not live provider connections.

### Refugee/host-community and insurance

Existing inclusive partner and insurer foundations were retained. Focused policy/contract tests pass, but the tests do not establish a signed service-partner mandate, insurer appointment, underwriting or product authority, real premium settlement, a field pilot, or regulatory permission. Operational flags and external approvals remain separate gates.

### Brand and dashboards

The existing official nine-colour palette and semantic light/dark token system were preserved. The theme audit passes for 96 CSS files and 17 dashboard theme contracts; it found no hard-coded official palette hex values in the scanned non-brand CSS. This is source-level theme-contract evidence, not a fresh visual acceptance of every deployed dashboard at mobile and desktop sizes.

## Source and runtime constraints

- Input archive SHA-256: `fa204a5c7f7192e394016d1908a7f665f50c335ad511f6762839504ae029294e`.
- ZIP comment / uploaded source commit identifier: `15c875f3398daa40d2b6b69f2be26699b1719cac`.
- Input archive has no `.git` directory.
- Observed runtime: Node `v22.16.0`; npm `10.9.2`.
- Repository runtime contract: Node `>=24.15.0`; npm `>=11.0.0`.
- No root/backend/frontend `node_modules` directory was supplied; outbound network/DNS from the execution container was unavailable.
- Backend build attempt reaches bootstrap loading and fails because package `pino` is missing.
- Frontend build attempt fails because `vite` is not installed (`vite: not found`, exit 127).
- GitHub branch `main` is displayed on the public repository page; the uploaded snapshot's exact commit is confirmed by the commit permalink, but the latest remote `main` pointer and branch synchronization were not established from a Git checkout.
- Vercel inspection returned the JavaScript-required application shell only. No authenticated page interactions, frontend deployment SHA or browser E2E were established.
- Render health/readiness endpoints and deployment identity were not retrievable in this execution; backend live readiness and Render SHA remain unknown.
- No GitHub commit, push, pull request, Vercel deployment, Render deployment or production configuration change is claimed.

## Additional repository gates

- Zero-byte regression: **PASS** — 201 baseline empty-file entries remain unchanged; no new unreviewed zero-byte files were introduced.
- Platform production-approval gate: **BLOCKED** — protected evidence `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE` and `TITECH_APPROVAL_EXPIRES_AT` is missing. No approval flag was altered.

## Acceptance state

- Native source, focused, structural and static gates: **PASS** as itemized in `TEST_RESULTS.md`.
- Multilingual resource structure: **PASS**, 748 keys per locale (English source plus the three target locale catalogs). This is not human linguistic approval.
- i18n release gate: **BLOCKED_HUMAN_REVIEW**; 2,244 target-locale entries lack current human approvals, 720 critical entries lack independent approvals, 183 legal entries lack legal approval, no qualified reviewers are registered, Arabic RTL visual acceptance is missing and cross-locale browser E2E is missing.
- Runtime and production builds: **BLOCKED** by unsupported host runtime and absent dependencies.
- MongoDB replica-set and Redis runtime integration: **NOT RUN**.
- Authenticated browser E2E / mobile RTL visual review / cross-tenant adversarial browser tests: **NOT RUN**.
- Provider sandbox/live UAT, licensed partner approval, actual payment/settlement and school receipt: **NOT RUN / EXTERNAL**.
- Release: **PARTIALLY COMPLETED — BLOCKED**; `productionApproved=false`.

See `SOURCE_AND_DEPLOYMENT_IDENTITY.md`, `CHANGE_DISCOVERY.md`, `TEST_RESULTS.md`, `OPEN_BLOCKERS.md`, `FILE_CHANGE_MANIFEST.csv` and `SHA256SUMS.txt` for supporting evidence.
