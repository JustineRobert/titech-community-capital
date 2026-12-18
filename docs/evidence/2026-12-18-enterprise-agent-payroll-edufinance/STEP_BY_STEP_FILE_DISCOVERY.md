# Step-by-step file and folder change discovery — 18 December 2026

This is a content-hash comparison between the original upload and the final local worktree, **not a Git diff**. The uploaded archive has no `.git` directory. The complete machine-readable manifest is `FILE_CHANGE_MANIFEST.csv` in this evidence directory.

## 1. Discover baseline

The audit inspected the canonical app router and navigation, the backend versioned route registry, permissions/RBAC, authentication, tenancy, audit, provider gateway, payment and ledger services, reconciliation, BankConnect, dashboard themes, translations, build/runtime contracts and the existing `ubuntu-float`, `payroll`, `edufinance`, `refugee-partners` and `insurance` modules.

## 2. Changed application and configuration files

### EduFinance backend

- `backend/modules/edufinance/eduFinance.policy.js` — versioned school-specific consent purpose, category and disclosure version constants.
- `backend/modules/edufinance/eduFinance.service.js` — school-recipient consent is created and checked through TITech's canonical consent service; consent must belong to the authenticated applicant and is validated within the existing Mongo transaction for application submission.
- `backend/modules/edufinance/eduFinance.controller.js` — controller for creating the consent evidence.
- `backend/modules/edufinance/eduFinance.routes.js` — authenticated, permission-gated consent route; no new authentication or consent authority.
- `backend/modules/edufinance/models/EduFinanceApplication.js` — consent and guardian authority references are immutable and protected from default selection.
- `backend/tests/unit/edufinance/eduFinance.route-contract.test.mjs` and `eduFinance.transaction-contract.test.mjs` — route/flag and transactional consent contracts.

### EduFinance frontend

- `frontend/src/services/eduFinanceApi.js` — canonical consent API call.
- `frontend/src/pages/edufinance/EduFinancePage.jsx` — authenticated parent/guardian intake, consent-before-submission, idempotent application request, own-application listing and truth-safe status messaging.
- `frontend/src/pages/edufinance/edufinance.css` — responsive form styling using existing semantic theme tokens.
- `frontend/src/i18n/locales/{en,sw,fr,ar}/education.json` — complete new EduFinance key set in the existing four locales; human review remains pending for non-English values.
- `frontend/.env.example` and `frontend/.env.production.example` — frontend discovery flags default false; backend remains authoritative.

### UbuntuFloat

- `backend/modules/ubuntu-float/domain/capabilities.js` — advance financing explicitly disabled while active model/route mismatch remains; provider identity mapping reported disabled; company tagline declared.
- `frontend/src/pages/ubuntu-float/UbuntuFloatPage.jsx` and `.css` — display provider identity limitation and financing gate; official tagline surfaced using the existing theme.
- `backend/modules/ubuntu-float/tests/ubuntuFloatRules.test.js`, `ubuntuFloatPermissions.test.js`, `ubuntuFloatSecurityContract.test.js` — verify fail-closed capabilities and actual active permission boundaries; no money-moving routes granted.
- `backend/.env.example`, `backend/.env.production.example` — align the advance-application flag name and retain false defaults.
- `scripts/titech-hosting-gate.mjs` — check the corrected flag key.

### Test reports / generated outputs

- `reports/i18n-coverage-2026-12-18.json`, `reports/official-company-contact-gate.json`, `reports/official-theme-audit.json`, `reports/rbac-security-gate.json`, `reports/titech-hosting-gate.json` — generated evidence outputs.

## 3. Deliberately unchanged architecture

No new authentication provider, JWT storage, tenant engine, loan engine, payment engine, ledger, balance authority, provider registry, navigation registry or theme authority was introduced. The official circular logo and nine-colour theme tokens were retained. Refugee/host-community and insurance modules were not enabled or reclassified as licensed services.

## 4. Full changed path inventory

Use `FILE_CHANGE_MANIFEST.csv` for every modified/added/deleted file and its original/current SHA-256. The final bundle includes the full evidence, including command logs and reports.


## Archive-to-worktree change totals — 18 December 2026

The content-hash manifest currently records **46 added**, **29 modified** and **0 deleted** repository paths. This includes generated evidence and dated report files, and is a comparison to the uploaded ZIP, not a Git diff. The manifest excludes itself to avoid a self-referential hash.
