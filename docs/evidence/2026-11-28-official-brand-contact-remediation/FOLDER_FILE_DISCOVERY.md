# Folder and file change discovery — 28 November 2026

This list maps the actual source edits. The machine-readable `CHANGED_FILES.csv` in this folder records every added/modified repository path against SHA-256 hashes of the supplied ZIP. No source file was deleted; an archive filename containing a legacy mojibake sequence was restored to its exact original path during packaging so it is not treated as a deletion.

## 1. Official branding/contact runtime

- `frontend/src/branding/officialContacts.js` — new single-source formatting/link module; derives contacts from `frontend/src/branding/brand.js` and postal address from the existing organization profile. It does not create a separate contact store or assert a DPO appointment.

## 2. Legal content and company contact surfaces

- `frontend/src/legal/legalConfig.js` — canonical contact records, WhatsApp metadata and postal details use the shared official source.
- `frontend/src/legal/PrivacyPolicy.jsx` — replaces stale privacy email/phone fallbacks, adds official WhatsApp link.
- `frontend/src/legal/TermsOfService.jsx` — same identity/contact source for terms page.
- `frontend/src/legal/Disclaimer.jsx` — same identity/contact source for legal disclaimer.
- `frontend/src/legal/documents/PrivacyPolicy.jsx` — canonical contact and fallback metadata.
- `frontend/src/legal/documents/TermsOfService.jsx` — canonical contact and fallback metadata.
- `frontend/src/legal/documents/GeneralDisclaimer.jsx` — canonical contact and fallback metadata.
- `frontend/src/legal/documents/FinancialDisclaimer.jsx` — canonical contact/WhatsApp constants.
- `frontend/src/pages/Legal.jsx` — canonical company contact and postal display.
- `frontend/src/pages/PrivacyPolicy.jsx` — routes privacy/data-protection requests to one official organization inbox, removes the unverified DPO-contact implication, and adds the verified WhatsApp channel.

## 3. Regression gates and quality orchestration

- `scripts/official-company-contact-gate.mjs` — new seven-check contact/tagline/legal-surface gate; generates `reports/official-company-contact-gate.json`.
- `scripts/official-company-contact-gate.test.mjs` — new node:test wrapper.
- `scripts/organization-profile-gate.mjs` — accepts the canonical profile helper reference for the postal/legal address instead of requiring duplicate literal address strings.
- `package.json` — registers `audit:contacts`, wires the gate into `check`, and registers `test:company-contacts` in `test:ci`.

## 4. Dated reports and evidence

- `README.md` — adds the latest dated archive-local implementation and limitation summary.
- `reports/official-company-contact-gate.json` — generated contact-gate result.
- `reports/official-theme-audit.json` — refreshed nine-colour/shared-token theme evidence.
- `reports/rbac-security-gate.json` — refreshed static RBAC result.
- `reports/runtime-import-audit.json` — refreshed import inventory.
- `reports/titech-enterprise-master-gate.json` — refreshed enterprise blocker status.
- `reports/titech-implementation-gate-2026-10-02.json` — refreshed implementation contract gate.
- `reports/evidence/golden-money-path-proof.json` — changed by the existing verification run; refer to the file itself for exact recorded proof scope.
- `reports/repository-truth-inventory-2026-11-28.json`, `reports/test-discovery-audit.json`, `reports/titech-90-day-readiness.json`, and `reports/titech-brand-gate.json` — generated audit inventories. The repository truth report records the measured SHA-256 of the exact uploaded ZIP.
- `docs/REPOSITORY_TRUTH_INVENTORY_2026-11-28.md` — generated repository inventory narrative.

## 5. How to inspect the changes step by step

1. Open `branding/TITECH_ORGANIZATION_PROFILE.json` and `frontend/src/branding/brand.js` to confirm the original company identity/contact/tagline source. These canonical profile files were preserved, not replaced.
2. Open `frontend/src/branding/officialContacts.js` to see the shared formatting and URL derivation.
3. Compare the nine legal surfaces listed above. Check imports from `officialContacts.js`; confirm no hardcoded privacy/DPO alias or unrelated phone remains in `frontend/src`.
4. Open `scripts/official-company-contact-gate.mjs` and run `node scripts/official-company-contact-gate.mjs` to reproduce the seven checks.
5. Open `package.json` and inspect `check`/`test:ci` wiring; run `npm run test:company-contacts` when Node's native test runner is available.
6. Run `node scripts/official-theme-audit.mjs`, `node scripts/organization-profile-gate.mjs`, `node scripts/financial-static-gate.mjs`, `node scripts/rbac-security-gate.mjs` and `node scripts/enterprise-gate.mjs --syntax` to reproduce static checks.
7. Read `EXECUTION_REPORT.md`, `TEST_RESULTS.md` and `PLATFORM_GAP_REGISTER.md` before treating any capability as release-ready.
8. Use `CHANGED_FILES.csv` for the exact added/modified path set and original/current hashes. The manifest checksum is in `CHANGED_FILES.csv.sha256`.
