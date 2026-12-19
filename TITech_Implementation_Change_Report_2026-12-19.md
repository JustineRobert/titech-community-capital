# TITech Community Capital — implementation and change report — 19 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied)  
**Tagline:** Community Finance. Stronger Together.  
**Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200

## What changed

- Integrated allowlisted browser language preference headers into both canonical frontend API clients and an API-wide request locale middleware.
- Added four-language Payroll text resources and connected the existing Payroll page to the current i18n provider.
- Corrected missing TITechChat translation keys in all four locale resources.
- Extended i18n and backend request-locale regression tests.
- Updated platform truth, implementation inventory and README with current execution evidence and blockers.

No changes were made to payment execution rules, ledger authorities, account balances, authentication token storage, tenant identity, external provider secrets or feature activation. The official logo, palette and light/dark theme system were retained.

## What was already present and remains partial

- EduFinance application intake exists and uses purpose-specific consent and applicant-scoped access. School/campus verification, authoritative invoice verification, lender decision/offer/agreement, real disbursement, settlement, school receipt and repayment reconciliation are not complete or not proven.
- Payroll batch upload/approval/process/report/reconcile and webhook foundations exist. Employer KYB/tenant provisioning, complete employee/beneficiary verification, governed provider tariffs and immutable batch quotes, real provider UAT and paid/settled payroll E2E remain open.
- Refugee/host-community and insurer partner-serving foundations and tests exist; they do not prove partner mandates, insurer appointment, licenses, product authorization or regulatory approval.

## Verification

111 distinct focused Node-native tests passed. Source syntax parsing and static gates passed as detailed in `docs/evidence/2026-12-19-platform-i18n-payroll-increment/TEST_RESULTS.md`. Supported runtime and dependency-complete builds did not pass in this execution environment. No browser E2E, MongoDB replica-set, Redis, provider UAT or live deployment SHA evidence was obtained.

## Release decision

**PARTIALLY COMPLETED — BLOCKED.** No Git commit, push, pull request, deployment or real-money transfer is claimed. `productionApproved=false` remains unchanged.

## Download package basis

The updated source archive is an archive-local overlay based on the supplied ZIP, whose SHA-256 is `fa204a5c7f7192e394016d1908a7f665f50c335ad511f6762839504ae029294e`. The embedded ZIP comment matches GitHub commit `15c875f3398daa40d2b6b69f2be26699b1719cac`; this does not certify the latest remote `main` branch tip.

See `docs/evidence/2026-12-19-platform-i18n-payroll-increment/CHANGE_DISCOVERY.md` for every folder/file and the recommended inspection order.
