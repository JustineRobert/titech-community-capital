# File-by-file change log

This manifest compares the extracted working tree against the supplied ZIP. It distinguishes modified source files from generated evidence artifacts.

## Modified application/source files

| Path | Change | Why |
|---|---|---|
| `frontend/src/branding/dashboard-theme.css` | Added Billing and BankConnect roots to the shared dashboard theme selectors; added theme-aware panel, metric, navigation, form, table, focus and dark-mode coverage; cleaned responsive selector blocks. | Bring both operational workspaces under TITech's existing centralized light/dark theme system without introducing a second theme runtime. |
| `frontend/src/index.js` | Added `import './branding/dashboard-theme.css';`. | Ensure the alternate frontend entry point loads the same shared dashboard styling layer as the primary entry point. |
| `frontend/src/pages/billing/BillingDashboardPage.css` | Replaced fixed risk/error colours with `--titech-danger-border`, `--titech-state-danger`, and `--titech-danger-surface`. | Keep billing risk/error states aligned with semantic theme tokens in light and dark modes. |
| `scripts/official-theme-audit.mjs` | Added 14 dashboard-theme contracts covering declared dashboard roots and shared panel/focus/dark-mode rules; emitted `dashboardThemeCoverage` to JSON. | Make theme application auditable rather than relying on visual assumption. |
| `scripts/enterprise-remediation-gate.mjs` | Changed control-character regex audit to accept only explicitly documented intentional rejection/sanitization patterns; undocumented patterns still fail. | Remove a known false positive for intentional input-validation controls without deleting or weakening those controls. |

## Generated repository reports

| Path | Evidence |
|---|---|
| `reports/official-company-contact-gate.json` | Official identity, contact-source and postal-address gate result. |
| `reports/official-theme-audit.json` | Official palette, CSS scan and dashboard-theme contract result. |
| `reports/release-readiness.json` | Non-strict/strict release readiness audit output; strict status remains blocked by runtime mismatch. |
| `reports/runtime-import-audit.json` | Repository import-audit output; residual findings are not hidden. |
| `reports/titech-rbac-gate.json` | Static RBAC policy/service contract output. |

## Added execution evidence

- `docs/evidence/2026-12-06-archive-remediation/EXECUTION_REPORT.md`
- `docs/evidence/2026-12-06-archive-remediation/FILE_BY_FILE_CHANGELOG.md`
- `docs/evidence/2026-12-06-archive-remediation/TEST_EVIDENCE.md`
- `docs/evidence/2026-12-06-archive-remediation/RELEASE_READINESS.md`
- `docs/evidence/2026-12-06-archive-remediation/archive-diff-manifest.json` (SHA-256 comparison against every file in the supplied ZIP)
- `docs/evidence/2026-12-06-archive-remediation/source-changes.patch` (portable unified diff for the five modified source files)
- `docs/evidence/2026-12-06-archive-remediation/zero-byte-inventory.csv` (all 206 zero-byte archive members, retained and explicitly unclassified)
- `docs/evidence/2026-12-06-archive-remediation/logs/` (the captured command outputs listed in the evidence report)

## Intentionally not changed

- `branding/TITECH_OFFICIAL_THEME.json`, official palette, logo assets, product name, legal entity name and official tagline: already correct in the supplied archive and verified by source gates.
- Canonical JWT, refresh-cookie, authentication, RBAC, tenant, Redis, audit, payment, ledger and reconciliation services: no additional financial/security architecture was introduced as part of this bounded theme/audit task.
- The 206 zero-byte files: retained pending purpose/import/Git-history classification.
- Historical documents and immutable historical references: not rewritten to hide prior wording or project history.

## Change discovery commands

From the repository root:

```bash
# Locate the dashboard theme roots and coverage contracts
grep -nE 'titech-billing-page|bankconnect-page|dashboardThemeContracts' \
  frontend/src/branding/dashboard-theme.css scripts/official-theme-audit.mjs

# Inspect the alternate entry point theme import
grep -n 'dashboard-theme.css' frontend/src/index.js

# Inspect billing semantic state tokens
grep -nE 'billing-error|billing-metric--risk|billing-status.is-risk|titech-state-danger' \
  frontend/src/pages/billing/BillingDashboardPage.css

# Inspect the documented control-regex audit rule
grep -nE 'documentedControlCharacterRegex|NO_CONTROL_REGEX_LITERAL' \
  scripts/enterprise-remediation-gate.mjs

# Re-run the theme audit
node scripts/official-theme-audit.mjs
```
