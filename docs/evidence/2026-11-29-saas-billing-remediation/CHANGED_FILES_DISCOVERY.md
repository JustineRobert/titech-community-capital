# Changed-file discovery — 29 November 2026

**Source baseline:** uploaded `titech-community-capital-main.zip`. The archive has no `.git` metadata; all paths are repository-relative. Every previous/new SHA-256 and byte count is recorded in `CHANGED_FILES_SHA256.csv`. That inventory cannot contain its own final hash; the delivered ZIP checksum is recorded in the handoff response/package checksum file.

## Discovery and execution sequence

1. Extracted the exact uploaded ZIP into an isolated working directory and verified that no `.git` directory or Git object database was present.
2. Recorded the original archive file map and SHA-256 for each regular file.
3. Scanned the original archive for zero-byte files and independently classified 22 canonical `backend/commercial/` files plus 82 additional billing/payment/settlement-related paths.
4. Inspected routes, models, services, permissions, dashboards, payment/ledger boundaries, tests and official theme/branding configuration before implementation.
5. Populated the 22 target files and added service foundation/tests without mounting new write APIs or activating live money movement.
6. Preserved and separately classified 78 additional empty files; avoided creating a duplicate provider callback or settlement implementation.
7. Ran unit tests, source syntax checks, focused billing/core/theme/organization/financial gates and captured their exact outputs.
8. Compared the final working tree to the uploaded ZIP; generated the complete changed-file SHA-256 inventory.
9. Built and integrity-checked the deliverable ZIP; it remains an archive-local snapshot, not a Git commit or deployment.

## File and folder changes

### Canonical commercial billing source files

- **Modified:** `backend/commercial/bridges/canonicalBillingRepository.bridge.js`
- **Modified:** `backend/commercial/config/billingCutover.config.js`
- **Modified:** `backend/commercial/config/billingRuntime.js`
- **Modified:** `backend/commercial/models/RevenueEntry.js`
- **Modified:** `backend/commercial/models/RevenueSettlement.js`
- **Modified:** `backend/commercial/models/billingPlan.model.js`
- **Modified:** `backend/commercial/models/entitlement.model.js`
- **Modified:** `backend/commercial/models/invoice.model.js`
- **Modified:** `backend/commercial/models/invoiceItem.model.js`
- **Modified:** `backend/commercial/models/subscription.model.js`
- **Modified:** `backend/commercial/models/subscriptionItem.model.js`
- **Modified:** `backend/commercial/repositories/billingRepository.js`
- **Modified:** `backend/commercial/repositories/revenueEntry.repository.js`
- **Modified:** `backend/commercial/repositories/revenueSettlement.repository.js`
- **Created:** `backend/commercial/services/billing/billingDomain.utils.js`
- **Modified:** `backend/commercial/services/billing/billingInvoice.service.js`
- **Modified:** `backend/commercial/services/billing/saasBilling.service.js`
- **Modified:** `backend/commercial/services/saas/billingPlan.service.js`
- **Modified:** `backend/commercial/services/saas/index.js`
- **Modified:** `backend/commercial/services/saas/subscription.service.js`
- **Modified:** `backend/commercial/services/transactionRevenue/revenueEntry.service.js`
- **Modified:** `backend/commercial/services/transactionRevenue/revenueReversal.service.js`
- **Modified:** `backend/commercial/services/transactionRevenue/settlement.service.js`

### Billing tests and migration verifier

- **Created:** `backend/tests/unit/commercial/saas/billingLifecycle.foundation.test.mjs`
- **Created:** `backend/tests/unit/commercial/saas/billingMigrationVerifier.test.mjs`

### Migration verifier CLI

- **Modified:** `backend/scripts/commercial/verifySaasBillingMigration.js`

### Adjacent cutover and callback documentation

- **Modified:** `backend/docs/commercial/BILLING_CONSOLIDATION.md`
- **Modified:** `backend/docs/commercial/STAGE_01C_CUTOVER_RUNBOOK.md`

### Billing documentation

- **Created:** `docs/billing/ADDITIONAL_ZERO_BYTE_REVIEW.md`
- **Modified:** `docs/billing/BILLING_EXISTING_ARCHITECTURE_MAP.md`
- **Modified:** `docs/billing/BILLING_GAP_ANALYSIS.md`
- **Modified:** `docs/billing/BILLING_IMPLEMENTATION_INVENTORY.md`
- **Modified:** `docs/billing/BILLING_RELEASE_READINESS.md`
- **Modified:** `docs/billing/BILLING_TARGET_ARCHITECTURE.md`
- **Created:** `docs/billing/SAAS_BILLING_API_REFERENCE.md`
- **Created:** `docs/billing/SAAS_BILLING_ARCHITECTURE.md`
- **Created:** `docs/billing/SAAS_BILLING_FINANCIAL_CONTROLS.md`
- **Created:** `docs/billing/SAAS_BILLING_LIFECYCLE.md`
- **Created:** `docs/billing/SAAS_BILLING_RELEASE_READINESS.md`
- **Created:** `docs/billing/SAAS_BILLING_SECURITY.md`
- **Created:** `docs/billing/SAAS_BILLING_TEST_REPORT.md`
- **Created:** `docs/billing/SAAS_BILLING_ZERO_BYTE_REMEDIATION_REPORT.md`

### Execution evidence

- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/ADDITIONAL_ZERO_BYTE_INVENTORY.csv`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/CHANGED_FILES_DISCOVERY.md`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/CHANGED_FILES_SHA256.csv`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/EXECUTION_SUMMARY.md`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/TITECH_PLATFORM_PROGRESS.md`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/VERIFICATION_RESULTS.md`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/ZERO_BYTE_INVENTORY.csv`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/backend-build.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/backend-jest-ci.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/backend-syntax-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-dashboard-contract.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-foundation-final.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-foundation.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-migration-live-check.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-payment-import-probe.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-read-gate-final.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-read-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-read-service-tests.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-read-tests.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-source-syntax-final.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/billing-source-syntax.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/command-exit-codes.tsv`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/commercial-core-gate-final.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/commercial-core-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/commercial-unit-tests.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/contacts-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/financial-static-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/format-check.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/frontend-build.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/full-repository-syntax.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/lint-backend.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/migration-verifier-help.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/official-theme-gate-final.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/official-theme-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/organization-contact-tests.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/organization-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/runtime-import-audit.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/supported-runtime-gate.log`
- **Created:** `docs/evidence/2026-11-29-saas-billing-remediation/test-discovery-audit.log`

### Generated audit report outputs

- **Modified:** `reports/official-company-contact-gate.json`
- **Modified:** `reports/official-theme-audit.json`
- **Modified:** `reports/runtime-import-audit.json`
- **Created:** `reports/test-discovery-audit.json`

### Root, runtime and supporting changes

- **Modified:** `README.md`
- **Modified:** `backend/jest.config.cjs`
- **Modified:** `backend/modules/payment/callbacks/README.md`
- **Modified:** `docs/TITECH_PLATFORM_TRUTH.md`
- **Modified:** `package.json`

## Preserved without rewrite

- The three current billing route experiences: `/platform/billing`, `/settings/billing`, `/finance/billing-operations`.
- The shared route-aware billing dashboard component and GET-only `/api/v1/billing` read API.
- The existing landing page `frontend/src/pages/public/InstitutionalPublicPages.jsx` and its previously implemented institutional discovery content.
- Official circular logo, nine official colors, semantic light/dark theme files and canonical brand identity.
- Existing JWT/HttpOnly refresh-cookie, tenant/RBAC, audit, payment, ledger and reconciliation architecture; no replacement authentication, payment engine or general ledger was created.
- Existing refugee/host-community and authorized-insurance discovery language, without claiming partner or regulatory approval.

## Zero-byte outcome and limitations

The 22 originally reported canonical commercial source files are populated. Four additional adjacent empty files were filled (migration verifier, two cutover/consolidation documents, callback folder README). The other 78 additional billing/payment/settlement-adjacent candidates remain classified and retained. Total repository zero-byte count is 232 in the uploaded baseline and 206 in the final working tree. See `ZERO_BYTE_INVENTORY.csv` and `ADDITIONAL_ZERO_BYTE_INVENTORY.csv`.

The legacy payment service import defect is a confirmed issue: `billingPayment.service.js` uses CommonJS `require` under a native-ESM package. It is not treated as a working integration. The three dashboards and existing read API remain read-only; settlement, allocation, refunds, credit notes and collections are not operational write workflows.

## Hash inventory note

`CHANGED_FILES_SHA256.csv` lists all changed paths except its own self-hash (which would be recursive). The downloadable ZIP SHA-256 is supplied separately with the final delivery. No files were intentionally deleted.
