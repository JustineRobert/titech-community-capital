# Step-by-step file and folder change discovery

## 1. Establish the snapshot

1. Start from the supplied `titech-community-capital-main.zip` and compare working files with the exact archive member contents. Archive SHA-256 is recorded in `EXECUTION_REPORT.md` and `reports/zero-byte-remediation/summary.json`.
2. The archive does not contain `.git`. Consequently, this report uses content-hash comparison to identify changed files; it does not claim a Git diff, current `main` commit, remote branch equality or a push.
3. Open `FILE_CHANGE_MANIFEST.csv` for the compact list of all source/test/report files changed relative to the archive. `MASTER_REGISTER.csv` is the complete per-path zero-byte record for both supplied CSV inventories.

## 2. Backend identity and consent services

### `backend/modules/identity-onboarding/identityOnboarding.service.js`

- Search `withAuditTransaction` to inspect the existing MongoDB transaction boundary.
- Inspect `submitIdentityCredential`, `reviewIdentityCredential` and `appealIdentityDecision`: KYC mutation/save and audit event now share the same session.
- Inspect `grantMyInsuranceEnrolmentConsent`: insurer tenant and licence profile are re-read in the transaction; inactive, unverified, expired or changed insurer registration is rejected before consent commits.
- Inspect `withdrawMyInsuranceEnrolmentConsent`: participant/tenant/purpose-scoped consent update and audit write share one session.
- Inspect `assertOwnedIdentityDocument`: secure evidence lookup is tenant-, participant-, purpose- and deletion-scoped within the transaction.

### `backend/modules/consent/services/consentService.js`

- Search `normalizeContext` for optional `session` propagation.
- Inspect `grantConsent` and `withdrawConsent` to see the session passed through canonical service operations.
- Callers without a session remain supported, so this does not create another consent path.

### `backend/modules/consent/repositories/consentRepository.js`

- Inspect `findActive`, `findById`, `create` and `updateById` for optional session handling.
- Verify `updateById` adds the session to `findOneAndUpdate` options.

## 3. Backend regression tests

### `backend/tests/unit/inclusive-onboarding/identity-consent.transaction-contract.test.mjs`

- New source-contract test file.
- Covers KYC transaction/audit session binding, private evidence scoping, insurer grant/withdraw transaction/audit, insurer licence revalidation and canonical consent repository session propagation.
- Run with `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs`.

## 4. Frontend official theme integration

### `frontend/src/pages/inclusive-onboarding/InclusiveOnboardingPage.css`

- Review surface/background/foreground/border/focus and semantic success/warning/danger/status selectors.
- Fixed hexadecimal state colours are replaced with existing shared semantic tokens.

### `frontend/src/branding/dashboard-theme.css`

- Search `.titech-inclusive-page`, `.titech-inclusive-card`, `.titech-inclusive-status`, `.titech-inclusive-review-panel`.
- Existing theme bridge now applies to inclusive participant/insurer workspace surfaces, panels, focus and dark-mode selectors.
- No new palette or independent theme engine is created.

## 5. Audit scripts and source tests

### `scripts/official-theme-audit.mjs`

- Adds the inclusive workspace semantic-color test and adds inclusive roots/panels to coverage assertions.
- Run `node scripts/official-theme-audit.mjs`; output is stored in `reports/official-theme-audit.json`.

### `scripts/tests/core-dashboard-brand-contract.test.mjs`

- Adds the inclusive participant/insurer dashboard theme regression contract.
- Run `node --test scripts/tests/core-dashboard-brand-contract.test.mjs`.

## 6. Machine-readable gate reports

- `reports/official-company-contact-gate.json` — refreshed official organization/contact/tagline gate output.
- `reports/official-theme-audit.json` — refreshed nine-colour/light-dark theme output.
- `reports/titech-rbac-gate.json` — refreshed static RBAC source-gate output.
- `reports/zero-byte-remediation/MASTER_REGISTER.csv` — all 206 inventoried paths and their individual dispositions/statuses.
- `reports/zero-byte-remediation/summary.json` — reconciled counts, archive provenance, hash comparison and release decision.

## 7. Reproduce selected verification

From the repository root, run the commands listed in `TEST_EVIDENCE.md`. Logs and process exit codes are in `docs/evidence/2026-12-06-inclusive-audit-theme-remediation/logs/`.

**Important boundary:** the new transaction-contract tests inspect source contracts. They do not substitute for transaction-enabled MongoDB replica-set tests, failure injection, HTTP-level tenant isolation, or a production browser journey.
