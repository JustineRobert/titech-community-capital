# Open blockers and non-verified requirements — 19 December 2026

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied organization record:** ERN 80049233029029 · titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200.  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com


## 1. Release posture

**`productionApproved=false` — do not release as production-approved.** The protected approval gate is blocked. Do not override it, generate fake approval evidence, or infer approval from source tests.

## 2. Execution environment and builds

- Upgrade execution/CI to Node `>=24.15.0` and npm `>=11.0.0`, then rerun the required full pipeline under the pinned version.
- Install dependencies from the existing lockfiles in a network-enabled, trusted CI environment. No dependencies were added by this increment.
- Backend build/bootstrap check currently fails because `pino` is unavailable in this environment.
- Frontend build currently fails because `vite` is unavailable.
- Run full backend Jest, frontend Vitest, complete `npm run test:ci`, production build, container build and migration checks after installing supported toolchain/dependencies.

## 3. Runtime and integration evidence

- Provision controlled MongoDB replica-set and Redis integration; run database-backed tests, transaction behavior, index checks, Redis-backed worker and multi-instance tests.
- Run authenticated Playwright browser E2E against the actual app, including mobile/responsive viewports, keyboard and assistive-technology checks, theme toggles, Arabic RTL, role-based access and cross-tenant adversarial cases.
- Verify the deployed Vercel and Render SHAs, frontend/backend compatibility, health/readiness, environment configuration, logs, rollback and monitoring. No deployment action has been taken by this execution.
- Establish a fresh Git clone and reconcile this ZIP overlay with current `main`; no current remote SHA could be retrieved.

## 4. Payroll end-to-end completion

The new flow diagram is explanatory only. Remaining payroll work includes employer KYB and approval, tenant/funding mandate setup, employee registration and beneficiary ownership verification, secure bulk import and deduplication, approved fee schedule and immutable fee quote, maker-checker separation, verified funding, idempotent provider instructions, timeout/UNKNOWN recovery, real provider UAT, signed callback verification, settlement evidence, balanced ledger journals, employer reconciliation, employee receipts and full two-tenant browser E2E. MTN/Airtel/M-Pesa/bank/aggregator names are channel categories only, not proof of a live integration or permission to route funds.

## 5. Other institutional and product journeys

- **SACCO/VSLA/Chama/ROSCA/cooperatives:** complete institutional KYB/due diligence and maker-checker approvals, tenant provisioning, member KYC and consent, officer/governance setup, group-type-specific rules, group financial-account mapping, member contributions through actual provider outcome, settlement, double-entry ledger and reconciliation; mount and browser-verify actual routes.
- **EduFinance:** verify schools/campuses and licences, bank ownership, fee schedule and invoice, confirm guardian authority, establish authorized lender/product/underwriting, execute approved school-directed disbursement, reconcile school receipt, and implement servicing/repayment/collections and disputes.
- **UbuntuFloat:** complete partner/provider contractual identity mapping and authenticated API verification, agent KYB/outlets/hierarchy, provider-observed positions, credit institution approval, lender offers, advance agreements, disbursement and repayment settlement. Current advance/disbursement remains fail-closed.
- **Refugee/host communities:** obtain written, scoped and current agreements with legitimate humanitarian/institutional partners; define safeguarding, consent, data minimization, referral and complaints handling; verify service eligibility and operational support before enabling cohort workflows.
- **Insurers:** independently verify insurer legal authorization, appointment/distribution authority, product-specific permissions, applicable disclosures, claims/complaints responsibility, premium/commission treatment, consent, partner integration and regulatory approvals. Source code does not confer an insurance licence.

## 6. Multilingual human acceptance

Structural key parity at 773 keys in four locale bundles is not equivalent to production translation approval. The current gate records zero qualified reviewer profiles and 2,319 target strings pending approval; critical and legal translations need independent review, Arabic RTL needs visual acceptance and every locale needs real browser E2E. Do not edit review reports or mark approval without authenticated, qualified human reviewers and recorded evidence.

## 7. External provider, regulatory and organizational approvals

Obtain approved merchant accounts, country-specific provider specifications, sandbox/UAT credentials, signed callback specifications, provider confirmations and settlement statements; obtain bank/aggregator mandates and execute documented legal agreements. Validate the company's current registry information and applicable licences with authoritative sources. All supplied registration/contact details are owner-provided inputs, not certifications produced by these checks.

## 8. Zero-byte files

All 201 zero-byte paths remain exactly as found in the source archive. 189 remain blocked pending owner and Git history review; 10 preserve confirmed successor files; one is pending generated-build evidence; one is an intentional marker. Do not mass-fill or delete them. Review individual paths against a fresh repository clone, ownership, file references, build/deploy inputs and history before any future change.

