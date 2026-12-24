# Blockers and release decision — 24 December 2026

## Current decision

**PARTIALLY REMEDIATED — NOT READY FOR PRODUCTION.** `productionApproved=false` remains unchanged.

## P0 engineering blockers

1. Install and execute under Node.js 24.15.0+ and npm 11+, using all committed lockfiles and without weakening `engine-strict`.
2. Install the missing backend/frontend dependency trees: backend Jest and Pino, frontend Vite and Vitest are not present in the extracted archive's `node_modules` directories.
3. Re-run complete backend Jest, frontend Vitest, lint, format, build, CI and production bootstrap tests under the supported runtime.
4. Review and triage 207 legacy/non-critical local-import warnings. The canonical financial import surface passed the audit; do not bulk-edit legacy paths.
5. Review 189 zero-byte baseline files with owner and Git-history context. The zero-byte gate reports no new/unreviewed zero-byte file, but this is not permission to delete historical files.

## P0/P1 integrated proof blockers

1. Provision isolated MongoDB replica-set and Redis infrastructure; verify transactions, rollback, indexes, readiness, session and multi-instance behavior.
2. Complete institution KYB, authorized maker-checker approval, tenant provisioning, member identity/consent and account configuration in database-backed browser E2E.
3. Complete distinct SACCO, VSLA, Chama, ROSCA and cooperative lifecycle E2E with tenant-specific policies and finance mapping.
4. Prove provider-backed contribution → verified settlement evidence → canonical transaction → balanced journal → balance/receipt → provider statement reconciliation.
5. Execute authenticated two-tenant adversarial RBAC/IDOR and session lifecycle browser/API tests.
6. Complete authenticated Playwright E2E for every active dashboard and all authorized personas. The theme audit is not browser proof.
7. Complete Redis Socket.IO adapter and authenticated two-user TITechChat E2E.
8. Complete offline/device sync, replay, revocation and conflict E2E; complete USSD provider/shortcode and callback UAT.

## Provider and partner blockers

- MTN sandbox credentials, merchant product configuration, callback/status UAT and provider settlement evidence.
- Airtel or bank contracts, country-specific credentials, technical integration and independent settlement/reconciliation evidence.
- MindCare authorized clinical/rehabilitation facilities, professionals, safeguarding, privacy, crisis-response and governance prerequisites before clinical services.
- UbuntuFloat provider-agent identity and float confirmation; licensed lender/partner mandates before any credit, advance, transfer or repayment.
- Refugee/host-community partner due diligence, lawful data sharing and operational acceptance.
- Insurer appointment/distribution/underwriting authority and data-sharing arrangements before regulated insurance operations.
- Authorized PDM/Emyooga, EduFinance and payroll partners before programme funding or settlement claims.

## Other release blockers

- I18n production gate: 2,370 target translation approvals absent; Kiswahili/French/Arabic remain pending linguistic review; English source review, Arabic RTL visual acceptance and cross-locale browser E2E missing.
- No live Vercel/Render deployment SHA, successful browser smoke or verified backend health/readiness in this run.
- Monitoring, backup/restore, rollback, incident response and production support drills were not executed.
- Legal/regulatory classification, privacy review, provider contracts, institutional pilot acceptance and commercial traction require genuine external evidence.

## Release gates

Maintain `productionApproved=false`. Do not enable live money movement, provider production flags, lending, clinical services, insurance distribution or government disbursement solely to make dashboards look complete. A successful build, route, source test, provider request or dashboard render does not satisfy the production gates.
