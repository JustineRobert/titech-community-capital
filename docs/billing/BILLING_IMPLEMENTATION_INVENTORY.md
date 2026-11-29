# SaaS billing implementation inventory — 29 November 2026

**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Release status:** NOT READY · `productionApproved=false`

## Evidence boundary

This is an archive-local implementation increment against the supplied ZIP. The ZIP has no `.git` metadata. It therefore cannot prove a branch, source commit, GitHub synchronization, remote push, CI run or deployment. Source-level contracts and dependency-free Node tests are distinguished from database-backed integration and browser E2E evidence.

## Capability inventory

| Capability | Current implementation | Evidence status | Remaining proof / gap |
|---|---|---|---|
| Existing billing dashboards | Three role-oriented route experiences: `/platform/billing`, `/settings/billing`, `/finance/billing-operations`; shared route-aware dashboard and read API retained | PRESENT / READ-ONLY; source and contract tested | Still no write workflow, real-browser E2E or live API session |
| Read-only billing API | `/api/v1/billing` GET projection with JWT-derived tenant context, RBAC, pagination and allowlisted fields | UNIT/STATIC TESTED | Runtime server + MongoDB cross-tenant integration proof unavailable |
| Official branding and themes | Official circular logo, nine-colour palette, semantic light/dark tokens, existing themes | STATIC AUDIT PASS | No screenshot-based cross-dashboard visual regression run in this environment |
| Plan model and service | Versioned draft plan records, integer minor-unit price, effective range, maker/checker activation | FOUNDATION IMPLEMENTED | No admin API, persisted DB integration or approved commercial price catalogue |
| Subscription model and service | Tenant-scoped create, entitlement snapshot, idempotency, transition allowlist, state history and audit hook | FOUNDATION IMPLEMENTED | Not registered in application, no subscription write REST API, no renewal job, no entitlement enforcement wiring |
| Invoice model and service | Server-resolved line/pricing source, exact minor-unit totals, tax approval gate, generation/idempotency keys, write-once issue transition and snapshot hash | FOUNDATION IMPLEMENTED | No configured source resolver, approved tax policy, invoice number DB verification, issuance API, PDF, delivery, credit-note or browser workflow |
| Billing repository | Injected registered Mongoose models and existing connection; transaction-scoped create/transition operations | FOUNDATION IMPLEMENTED | No canonical application model-registry injection or replica-set verification |
| Billing runtime controls | Capability flags fail closed by default; production approval is hard-coded false in this implementation; live collection/settlement/refunds/automated collection/ledger posting require independent approval | SOURCE + UNIT TESTED | Production configuration and control plane still need independent review |
| Commercial usage-fee assessment | Existing fee-rule/usage assessment and commercial revenue-entry/settlement modules completed or retained as separate commercial fee domain | UNIT TESTED WHERE LISTED | Do not treat this as subscription invoicing, customer cash receipt or a ledger settlement |
| Payment initiation/provider adapter | No new SaaS payment workflow was activated; existing provider/payment architecture remains separate | NOT IMPLEMENTED AS SaaS BILLING WRITE FLOW | Canonical payment service wiring, signed callbacks, provider inquiry, sandbox test and settlement proof remain outstanding |
| Payment allocation | No SaaS payment-to-invoice allocation service or route implemented | MISSING | Atomic partial/full allocation, overpayment and concurrency tests required |
| Reconciliation | Existing platform reconciliation remains distinct | NOT VERIFIED FOR SAAS BILLING | Settlement evidence, statement matching and exception workflow must be built/integrated |
| Refunds / credit notes | No SaaS refund or credit-note write lifecycle added | MISSING | Maker-checker, original-payment limits, provider result verification and accounting treatment required |
| Collections / dunning | Existing finance dashboard remains read-only | MISSING WRITE WORKFLOW | Reminders, disputes, grace policy, suppression, retry schedule and suspension rules required |
| MRR / ARR / revenue analytics | Existing dashboard does not claim unavailable values | NOT IMPLEMENTED AS AUTHORITATIVE | Approved definitions, currency separation and accounting recognition required |
| Live ledger posting | No direct ledger writes added; canonical financial core remains an injected adapter boundary | OFF / NOT VERIFIED | Finance chart-of-accounts and independent canonical posting/reversal tests required |
| Landing page and product discovery | Existing `InstitutionalPublicPages.jsx` implementation retained unchanged | PRESERVED | Browser visual verification not available in this runtime |
| Refugee / host-community / insurer pathway | Existing partner-governed capability discovery and fail-closed scope retained | PRESERVED; NOT LIVE AUTHORIZATION | No partner contract, insurer authorization, legal approval or live premium adapter established here |

## Zero-byte source remediation

All 22 originally reported empty files under `backend/commercial/` were populated and now have non-zero content. Their before/after byte sizes, hashes, final dispositions and verification evidence are recorded in:

- `../evidence/2026-11-29-saas-billing-remediation/ZERO_BYTE_INVENTORY.csv`
- `../evidence/2026-11-29-saas-billing-remediation/CHANGED_FILES_SHA256.csv`
- `../evidence/2026-11-29-saas-billing-remediation/CHANGED_FILES_DISCOVERY.md`
- `../evidence/2026-11-29-saas-billing-remediation/VERIFICATION_RESULTS.md`

The 22 paths span model definitions, repositories, plan/subscription/invoice service boundaries, runtime/cutover configuration, canonical repository bridge and commercial transaction-revenue support. Transaction-revenue support is not synonymous with SaaS subscription cash settlement.

A previously empty migration verification CLI was also implemented. It is read-only and refuses to claim migration success without stored migration state, expected collections/indexes, balanced stored reconciliation and zero migration record errors. Its live database check was not run because no supported runtime, Mongoose install or database URI/service was available.

## Empty test placeholders retained intentionally

The following additional empty test files are outside the original 22 production-source files. They have `.planned.md` companion contracts, remain explicitly NOT IMPLEMENTED and are excluded from Jest discovery so they cannot be misreported as passing tests:

- `backend/tests/commercial/compatibility/billingRuntime.test.js`
- `backend/tests/commercial/models/commercial.models.test.js`
- `backend/tests/commercial/services.test.js`
- `backend/tests/commercial/stage01d/stage01d.reconciliation.test.cjs`
- `backend/tests/commercial/stage01d/stage01d.shadowRead.test.cjs`
- `backend/tests/integration/commercial/transactionRevenue.integration.test.js`
- `backend/tests/unit/commercial/transactionRevenue/feeAssessment.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/feeCalculation.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/feeRule.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/revenueEntry.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/revenueReversal.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/settlement.service.test.js`
- `backend/tests/unit/commercial/transactionRevenue/transactionRevenue.service.test.js`

`backend/services/commercial/stage01dShadowReadService.js` is another empty legacy service path with no source import found during discovery. It is outside the canonical `backend/commercial/` SaaS billing path and is retained rather than removed without broader Stage 01D review.

## Interpretation

This increment eliminates the reported zero-byte commercial source files and introduces tested domain foundations. It does **not** deliver an operational enterprise SaaS billing product. No new write API is mounted, and all three existing dashboards remain read-only. Do not issue real invoices, collect money, process refunds, run collections or post to the production ledger based on this source-only increment.

## Additional zero-byte and dormant integration findings

The complete adjacent review covers 82 additional baseline zero-byte paths beyond the 22 target commercial source files. Four were filled (migration verifier, two cutover/consolidation documents and the payment-callback package README); 78 remain empty and are explicitly retained/classified in `ADDITIONAL_ZERO_BYTE_REVIEW.md`. There are 62 remaining empty modules in the separate `backend/modules/payment/callbacks/` package with no direct external imports found, 13 empty commercial test placeholders, and three other adjacent legacy/placeholder modules. The whole repository had 232 zero-byte files at input and has 206 now.

The pre-existing `backend/commercial/services/billing/billingPayment.service.js` and `backend/commercial/models/billingPayment.model.js` are not verified payment integration: they use CommonJS syntax in `.js` files under `backend/package.json` `type: module`, and direct ESM import of the service fails. They have no direct source imports. See `SAAS_BILLING_RELEASE_READINESS.md` for the mandatory remediation before payment reuse.
