# TITech Community Capital — 16 December 2026 remediation evidence

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Input archive:** `titech-community-capital-main.zip`  
**Input archive SHA-256:** `cc84185ad9615f7b4a339c5aac8564ca6d5bca30de02f8f876327d421624b7a3`

## Outcome

**PARTIALLY COMPLETED — REMAINING BLOCKERS.** Source-level remediation was applied for the tenant-scoped Reports API, report authorization/data normalization, Chat availability/retry semantics, and Dashboard availability-request coordination. Existing theme/identity and group policy gates were executed. `productionApproved=false` remains mandatory.

This work was performed against the uploaded source archive, not a Git checkout. The ZIP contains no `.git` directory. The current remote `main` SHA, commit ancestry, dirty worktree state and GitHub deployment SHA are not established. No commit, push or deployment is claimed.

## Evidence index

| File | Contents |
|---|---|
| `01-repository-baseline.md` | Archive identity, runtime versions and environment availability |
| `02-reports-remediation.md` | Report API, authorization, tenant scope, service and frontend remediation |
| `03-authentication-session-review.md` | Existing refresh/session architecture reviewed; runtime proof limits |
| `04-titechchat-availability.md` | Server-owned Chat state, request deduplication, retry semantics and blockers |
| `05-airtel-money-uganda.md` | Public Airtel onboarding evidence and missing account-specific API/UAT dependencies |
| `06-institutional-onboarding-and-groups.md` | Existing SACCO/group foundations and incomplete/disconnected lifecycle |
| `07-rbac-tenant-security-and-privacy.md` | Authorization and tenant boundaries; security verification limits |
| `08-branding-and-dashboard-themes.md` | Official identity, nine-colour palette and light/dark theme audit |
| `09-test-build-and-runtime-results.md` | Exact test commands, pass counts, build failures and unavailable services |
| `10-deployment-verification.md` | Git provenance, local services and deployment truth |
| `11-changed-files.md` | Folder-by-folder discovery, per-file change purpose and exact archive delta |
| `12-known-limitations-and-blockers.md` | Remaining work, dependencies and proof requirements |
| `13-final-release-assessment.md` | Formal release decision and production approval status |

## Applied changes

1. Added an approved report-type allowlist and date-range policy, trusted Tenant scope resolver and unit tests.
2. Added tenant-scoped `GET /api/reports/dashboard` and CSV/JSON export routes before the old globally guarded router.
3. Added action-specific report permissions and scoped role grants.
4. Corrected the existing admin report service's ESM/CommonJS mismatch and implemented missing tenant-aware fraud/compliance executive aggregators.
5. Removed synthetic zero defaults from the Reports UI, protected requests against stale-response overwrites and removed unsupported legacy PDF/XLSX export actions from this UI.
6. Routed Dashboard and Chat-page availability through one shared in-flight Chat status request; extended server status with reason codes, retryability and explicit capability states.
7. Prevented futile repeated retries when the server release flag is closed. Group messages and private attachments remain disabled.
8. Added 3 Chat availability policy tests and 3 report policy/tenant-scope tests.
9. Updated the existing Chat static production gate to verify the canonical shared availability service.
10. Preserved the uploaded official brand assets, theme files, existing authentication architecture, group/payment authorities and user files.

## Changed-file summary

Compared with the untouched extracted source archive: **10 existing files modified, 22 files added (including this manifest), 0 deleted; 32 changed paths total.** The list and per-file purposes are in `11-changed-files.md`.

## Important limits

A source check or dependency-free policy test does not prove production behavior. No live backend/frontend was started, MongoDB/Redis were not reachable, installed Node/npm versions do not satisfy the declared runtime and dependencies are absent. Auth refresh concurrency, reports against real tenant records, multi-user Chat, Airtel transactions, settlement, ledger posting, institutional onboarding and production deployment remain unverified or incomplete.
