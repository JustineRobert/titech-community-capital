# TITech Community Capital — archive-local implementation report

**Execution date:** 28 November 2026 (Africa/Kampala)  
**Source archive:** `titech-community-capital-main.zip`  
**Source archive SHA-256:** `496c72ad83c0f620049f5d8cb4fc052aa4cd00b3fa636124cad9c1f86b65a42b`  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD  
**Tagline:** Community Finance. Stronger Together.  
**Financial operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## 1. Executive verdict

This execution delivered a bounded, verified remediation to the supplied archive. It did **not** complete the requested platform-wide financial and institutional E2E implementation, and it does **not** establish enterprise production readiness.

The concrete implementation change is a canonical public company-contact source derived from the existing official organization profile. Legal, privacy, terms, and disclaimer surfaces (including the separate privacy-policy route and document variants) now use the profile's official email, telephone, WhatsApp and postal correspondence address. The privacy policies present one company inbox for privacy/data-protection enquiries and do not imply that a separately appointed DPO or data-protection team has been verified. Unverified `@titechcommunity.app` privacy/DPO addresses and an unrelated telephone number were removed from active frontend legal source. No separately appointed DPO is inferred: privacy inquiries use the company inbox until an authorized separate contact is configured. A regression gate and test were added and wired into root quality/CI orchestration.

The existing brand identity and nine-colour light/dark theme were preserved—not replaced. The audited palette is Deep Blue `#0030A0`, Electric Blue `#0058D8`, Bright Blue `#0066E8`, Cyan `#00B8F8`, Africa Green `#008000`, Lime Green `#A8F000`, Gold Yellow `#F8D800`, Navy Ink `#082B67`, and White `#FFFFFF`. The audit reports all 83 non-brand CSS files consume the shared token layer and verifies the circular-logo reference. This was a source/theme-contract audit, not browser-based visual regression.

## 2. Official organization identity applied

| Field | Canonical value |
|---|---|
| Product | TITech Community Capital |
| Registered entity | TITECH CAPITAL - SMC LTD |
| ERN | 80049233029029 |
| Official email | titechcapital@gmail.com |
| Telephone | +256782397907 |
| WhatsApp | +256772123546 |
| Postal correspondence | P.O. Box 601200, Clock Tower, Uganda |
| Tagline | Community Finance. Stronger Together. |

The ERN/certificate is recorded in the supplied project profile as owner-provided evidence, not independently authenticated. The postal address is a correspondence address and is not represented as a registered office. No licensing, regulator approval, DPO appointment, insurance authority, payment-service authority or right to hold customer funds is inferred.

## 3. Implemented changes

1. Added `frontend/src/branding/officialContacts.js`, which formats and exposes canonical email, telephone and WhatsApp display/link values from the existing `brand.js` organization profile. It also exposes the postal correspondence address without changing its legal meaning.
2. Refactored `frontend/src/legal/legalConfig.js` and the top-level Legal, Privacy Policy, Terms of Service, Disclaimer and separate privacy-policy route to consume this shared source.
3. Refactored document-level Privacy Policy, Terms of Service, General Disclaimer and Financial Disclaimer surfaces and fallback metadata to use the same source.
4. Removed old unverified privacy/DPO mailboxes and the unrelated phone number from active frontend source. Added a visible WhatsApp contact link where the legal page displays contact channels.
5. Added `scripts/official-company-contact-gate.mjs` and its node:test wrapper. The gate checks product/entity/tagline, official values, runtime mapping, postal-address labeling, all ten legal surfaces, absence of stale aliases/phone and absence of the obsolete tagline in active frontend source.
6. Wired `audit:contacts` into root `npm run check` and `test:company-contacts` into root `npm run test:ci`.
7. Updated `scripts/organization-profile-gate.mjs` so a shared-source reference to the official postal profile is accepted, rather than forcing duplicated literal company-address strings.
8. Refreshed the dated README and repository truth provenance. No canonical authentication, JWT, HttpOnly refresh-cookie, BroadcastChannel, tenancy, RBAC, Redis, payment, ledger, reconciliation or financial posting implementation was replaced or weakened.

## 4. Verification results

### Passed

| Check | Result | Meaning |
|---|---:|---|
| Dependency-free portion of root `npm run test:ci` | 355 passed, 0 failed | 29 TAP batches completed before backend Jest stage |
| Focused organization/contact regression tests | 2/2 passed | Shared official identity/contact contract |
| Company contact gate | 8/8 checks passed | Exact profile values and active legal surfaces |
| Organization profile gate | 14/14 checks passed | Identity, ERN provenance, postal source, theme and false production flag |
| Official theme audit | PASS | Nine palette values; 83 non-brand CSS token coverage; circular-logo reference |
| Financial static gate | PASS | 12 canonical financial files checked statically |
| RBAC security static gate | PASS | Existing static authorization contract gate |
| Enterprise syntax gate | PASS | 2,631 JS/TS-family files parsed |
| Implementation gate | PASS | Canonical bootstrap/theme contract |

### Blocked or not proven

- Local runtime is Node `v22.16.0` and npm `10.9.2`; the repository requires Node `>=24.15.0` and npm `>=11.0.0`.
- No root/backend/frontend `node_modules` directory exists. `npm run build:frontend` cannot find Vite; `npm run test:frontend:ci` cannot find Vitest; backend CI cannot load Jest. Root `npm run test:ci` therefore exits non-zero after the 355 dependency-free cases.
- MongoDB `127.0.0.1:27017` and Redis `127.0.0.1:6379` are not listening; browser E2E infrastructure is not configured. The frontend runtime environment file is absent.
- No live provider sandbox or settlement was executed. MTN MoMo configuration is incomplete; provider acceptance and production settlement remain unverified.
- No browser screenshots, visual regression suite, responsive viewport testing or WCAG manual/automated browser assessment were executed. Theme static audit is not visual acceptance.
- Runtime import audit reports 208 unresolved local import edges across 2,112 backend files; the audit marked none as canonical financial-surface critical. Legacy module-boundary audit still needs remediation/triage.
- Repository truth inventory records 232 zero-byte files across the repository; test discovery reports 201 test files, 26 empty test files and 33 planned/non-executable test specs.
- Commercial billing write lifecycle remains incomplete: 22 files under `backend/commercial` are zero-byte source files. Existing billing UI/read model is not a subscription/invoice/payment write lifecycle.
- The brand literal inventory warns of 1,575 non-official colour literals in frontend source. The shared CSS-token audit passes, but the remaining literals require careful component-by-component semantic review; no indiscriminate replacement was made.

## 5. Current enterprise gate

The generated master gate reports:

- `status`: `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`
- `productionApproved`: `false`
- open readiness rows: **23**
- explicitly `EXTERNAL_REQUIRED` rows: **2** (data-protection legal review and regulatory boundary/counsel review)

Other unverified rows cover clean dependency installation/build, browser E2E, MongoDB/Redis financial replay and reversal/refund proof, MTN sandbox/production, reconciliation matching, independent security assessment, pilot acceptance/ROI, paying customer and renewal/retention, deployment repeatability, restore/rollback, malware scanner infrastructure and private durable document storage.

The `production-approval-gate` remains blocked unless its protected approval evidence is supplied and all preceding gates are verified. This archive-local work does not set `productionApproved=true`.

## 6. Scope not implemented in this execution

No claim is made that the full SACCO contribution-to-loan-repayment journey, independent VSLA savings-cycle, Chama rotation/payout, cooperative lifecycle, subscription-to-invoice-to-payment billing write path, canonical referral qualification lifecycle, secure TITechChat realtime exchange, live BankConnect API, refugee/host-community partner delivery, insurer product/policy issuance, provider settlement, or production-grade operations/recovery were newly completed in this pass. Those areas still require the integration infrastructure, test execution and evidence detailed in the repository's existing readiness matrix.

## 7. Archive and source-control limitations

The supplied ZIP contains no `.git` directory or commit metadata. This execution edits and packages that local archive only; it did not push to GitHub `main`, create a Git commit, deploy Vercel, run a production migration, or alter an external account. The updated ZIP is the deliverable. Its contents and SHA-256 are provided with the final handoff.

## 8. Release decision

**Decision: NOT PRODUCTION READY.** This increment is an archive-local company identity/contact consistency remediation with source/static checks. It is not a complete E2E release and does not demonstrate a real institution pilot, verified payment settlement, complete billing writes, external legal/regulatory/provider approval, independent security assessment, browser visual acceptance, or restore proof.

```text
productionApproved: false
masterGateStatus: PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN
criticalBlockers: 23 open enterprise evidence rows (gate register)
externalBlockers: 2 explicitly tagged EXTERNAL_REQUIRED rows, plus other partner/provider/pilot dependencies
E2EAcceptance: PARTIAL
SACCOAcceptance: PARTIAL (no full live/integration journey proven in this execution)
BillingAcceptance: PARTIAL (read-only billing surface; write lifecycle incomplete)
ReferralAcceptance: PARTIAL (end-to-end route/qualification not verified)
TITechChatAcceptance: PARTIAL (secure realtime E2E not verified)
TenantIsolationAcceptance: PARTIAL (static RBAC pass; database-backed cross-tenant proof absent)
FinancialIntegrityAcceptance: PARTIAL (static invariant pass; MongoDB ledger replay absent)
DashboardVisualAcceptance: NOT SCORED / 100 (no browser screenshots or visual regression run)
```

**Principle retained:** Community Finance. Stronger Together. — Financial Correctness Before Convenience.
