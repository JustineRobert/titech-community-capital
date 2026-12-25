# Blockers and release decision — 25 December 2026

## Release decision

**PARTIALLY REMEDIATED — NOT READY FOR PRODUCTION.** Keep `productionApproved=false`.

## P0 engineering blockers

1. Run the repository with Node.js `24.15.0` and npm `11+` under the declared engine-strict contract.
2. Perform clean, lockfile-based dependency installation in a network-enabled supported runtime.
3. Run backend Jest, frontend Vitest, lint, formatting, full builds and CI to completion.
4. Triage 207 legacy/non-critical missing local-import warnings without bulk path rewrites.
5. Review 189 historical zero-byte files with owner and Git-history evidence; preserve until disposition is clear.

## P0/P1 operational proof blockers

1. Provision isolated MongoDB replica-set and Redis infrastructure; prove transactions, rollback, indexes, readiness and multi-instance session behavior.
2. Complete institution KYB, maker-checker approval, tenant provisioning, member identity/consent and financial-account configuration in authenticated browser E2E.
3. Complete distinct SACCO, VSLA, Chama, ROSCA and cooperative lifecycle tests.
4. Prove a genuine authorized provider contribution through verified settlement evidence, canonical financial transaction, balanced double-entry journal, receipt/statement and external provider statement reconciliation.
5. Execute adversarial cross-tenant RBAC/IDOR and session lifecycle tests.
6. Run authenticated Playwright E2E for every active dashboard/role and representative mobile/tablet/desktop viewports.
7. Complete Redis Socket.IO adapter and authenticated two-user TITechChat E2E.
8. Prove offline/device synchronization, replay, conflict handling, device revocation and USSD provider/shortcode UAT.

## Partner, provider and regulatory blockers

- MTN merchant/product configuration, credentials, signed callback/status UAT and settlement statements.
- Airtel and bank contracts, country-specific API credentials, callback verification and settlement proof.
- M-Pesa and other integrations only where the actual local provider product/API contract and merchant authorization support the required operation.
- MindCare facilities, qualified professionals, safeguarding, consent governance, crisis response, privacy and lawful data handling.
- UbuntuFloat provider-agent identity, provider-confirmed float/balances and signed operational agreements; licensed financing partners before any credit/advance.
- Refugee/host-community partner due diligence and lawful data-sharing agreements.
- Insurer appointment/distribution/underwriting authorization and carrier/data-sharing arrangements.
- PDM/Emyooga, EduFinance and payroll partner acceptance before funding/settlement claims.

## Other blockers

- I18n: 2,370 target entries have no qualified human approval; qualified reviewer profiles, English source approval, Arabic RTL acceptance and cross-locale browser E2E are missing.
- Chat: Redis distributed delivery and authenticated two-user Playwright proof are missing.
- Production approval gate: protected approval evidence is absent.
- Live Vercel/Render deployed SHAs, authenticated browser smoke, backend health/readiness and production service configuration are unverified.
- Monitoring, backup/restore, rollback, incident response and production support drills were not executed.
- Legal/regulatory classification, privacy reviews, contracts, institutional pilot acceptance and commercial traction require genuine external evidence.

## Release restrictions

Do not activate live money movement, lending, provider production flags, clinical services, insurance distribution, government disbursement or other regulated operations merely to make dashboards look complete. A green static contract or simulator does not satisfy production approval.
