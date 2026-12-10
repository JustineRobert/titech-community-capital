# Step-by-step folder and file discovery

## 1. Organization profile and identity

- **Modified `branding/TITECH_ORGANIZATION_PROFILE.json`** — added a `socialMedia.linkedinGroup` record with the exact user-supplied LinkedIn URL and provenance `USER_SUPPLIED_LINK`. Existing product name, registered entity, ERN, contacts, postal address, tagline, identity caveats and `productionApproved=false` were preserved.
- **Modified `frontend/src/branding/brand.js`** — exposed the same LinkedIn group URL in the canonical frontend organization object so the shared footer consumes the brand profile rather than a local hard-coded URL.

## 2. Shared application footer

- **Modified `frontend/src/components/Footer.jsx`** — added the `Linkedin` icon and a dedicated, accessible Social media navigation group. The link uses the supplied group URL, an explicit screen-reader label, `_blank`, `noopener noreferrer`, and stable test selector `titech-footer-linkedin`.
- **Modified `frontend/src/components/Footer.css`** — added a token-based label style that uses the existing footer semantic theme variables. No official palette values were hard-coded.

## 3. Source gate

- **Modified `scripts/official-company-contact-gate.mjs`** — added a check for the exact organization-profile URL, brand-source consistency, footer presence, safe external-link attributes and accessible label. This protects against accidental removal or unsafe rendering of the LinkedIn channel.

## 4. Top-level progress pointers

- **Modified `README.md`** — prepended a dated source-specific implementation/verification summary without rewriting prior dated history.
- **Modified `TITECH_PLATFORM_TRUTH.md`** — prepended the same current archive-local record; retained prior archive records below.

## 5. Generated machine-readable gate reports

- `reports/official-company-contact-gate.json`
- `reports/official-theme-audit.json`
- `reports/rbac-security-gate.json`
- `reports/titech-hosting-gate.json`

## 6. New evidence package

- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/REPOSITORY_BASELINE.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/EXECUTIVE_SUMMARY.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/PLATFORM_PROGRESS.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/CHANGED_FILES_DISCOVERY.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/TEST_EVIDENCE.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/RELEASE_DECISION.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/REMAINING_GAPS_AND_NEXT_ACTIONS.md`
- `docs/evidence/2026-12-10-owner-directed-inclusive-platform-update/CHANGE_MANIFEST.csv`
- Raw logs are under this evidence directory's `logs/` folder.

The change manifest is generated from a byte-level comparison against the supplied ZIP. It contains no deletions and excludes its own hash to avoid a self-referential checksum. Existing unchanged files and historical empty files are not misreported as modified.
