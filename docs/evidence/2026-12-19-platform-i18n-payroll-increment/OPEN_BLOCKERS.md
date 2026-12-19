# Open blockers and external dependencies

## P0 — Runtime and release infrastructure

1. Provision the repository-supported Node `>=24.15.0` and npm `>=11.0.0` build/test environment. The current host is Node `v22.16.0` / npm `10.9.2`.
2. Install locked root/backend/frontend dependencies via the approved safe install process in a network-enabled environment. Backend build currently fails on missing `pino`; frontend build fails because `vite` is unavailable. Then rerun full lint, Jest/Vitest, build and CI.
3. Obtain a Git checkout or verified GitHub clone, confirm the actual latest `main` ref, compare its SHA with the archive base commit `15c875f3398daa40d2b6b69f2be26699b1719cac`, and create a scoped branch/PR only after reviewing local diff and owner changes.
4. Obtain Vercel and Render deployment records (deployment IDs, serving SHAs, logs, environment configuration) and exercise frontend-to-backend communication using approved synthetic test accounts. Public frontend shell retrieval is not browser E2E proof; backend health/readiness and deployment SHA remain unverified.
5. Run MongoDB replica-set and Redis integration suites with isolated staging resources; prove transaction rollback, idempotency, distributed delivery and recovery.

## P0 — EduFinance external and technical dependencies

- School legal existence, licence, campus authority and school bank-account ownership must be independently verified.
- Parent/guardian authority and school invoice validity must be independently established. Applicant declarations are not invoice verification.
- Lender legal/regulatory due diligence, product catalogue, approved credit policy, consented data-sharing agreement and sandbox/API credentials are absent or unverified.
- Lender-controlled underwriting, offer, legal agreement acceptance, school-directed disbursement, verified provider settlement, school receipt, repayment allocation and reconciliation do not form a proved E2E lifecycle.
- Obtain qualified Uganda legal/regulatory review for the exact operating/funds-flow model; software implementation alone does not establish lending, payment or data-sharing authorization.

## P0 — Payroll external and technical dependencies

- Employer KYB/beneficial ownership/mandate review and canonical employer tenant-provisioning lifecycle are not complete as a tested end-to-end journey.
- Bulk employee onboarding, destination-account ownership verification and employee status controls need end-to-end tests.
- Authoritative provider tariffs, TITech fee schedule, immutable batch quotes, fee allocation, tax-on-fee handling and canonical fee posting/reversal are not evidenced as a complete production flow.
- MTN, Airtel, Safaricom/M-Pesa, bank and aggregator contracts, supported products, production credentials, UAT and settlement statements are external. Existing simulators/callback contracts are not live rails.
- Verify payroll funding/safeguarding model and local employment, tax and pension rules with qualified advisers; no automated statutory calculations were introduced.

## P1 — Multilingual quality and governance

- Four languages are structurally present, but Kiswahili/French/Arabic remain `draft_pending_linguistic_review` and the i18n registry remains internal beta.
- Current i18n production gate: 2,244 target entries lack current human approval; 720 critical entries lack independent approval; 183 legal entries lack separate approval; zero qualified translation reviewer profiles exist.
- Recruit/verify qualified language reviewers and domain reviewers (financial/legal/security/consent/payroll/safeguarding), review source bundle hashes, record per-entry approvals and re-run the gate.
- Implement or supply controlled reviewer workbench/workflow; the current gate reports `NOT_IMPLEMENTED` for the human-review workbench.
- Run actual Arabic RTL visual acceptance and cross-locale desktop/mobile browser E2E after dependencies and browser runners are available.
- Backend now exposes `req.locale`; existing API services/templates have not all been translated. A request locale context is not proof that every error, email, SMS, notification, report or document is localized.

## P1 — Partner, security and operational approvals

- Refugee/host-community onboarding remains dependent on authorized institutional partners, purpose-specific consent, data-protection review and safeguards. Existing source tests do not prove active partner mandates or a pilot.
- Insurer workflows remain dependent on insurer appointment, licence/product authority, contracts, underwriting/claims boundaries and premium-settlement arrangements. TITech must not represent itself as insurer/underwriter or licensed intermediary without authority.
- Independent security testing, backup/restore, DR, audit/log redaction review, operational incident runbooks and institutional pilot acceptance remain outstanding.

## Release invariant

The production-approval gate is BLOCKED because `TITECH_PRODUCTION_APPROVAL`, `TITECH_APPROVAL_REFERENCE` and `TITECH_APPROVAL_EXPIRES_AT` are not present as protected evidence. These must be supplied through the approved release process; they must not be fabricated or bypassed.

`productionApproved=false` remains mandatory. No real-money processing, provider activation, partner approval, legal authorization, or deployment is claimed by this archive-local increment.
