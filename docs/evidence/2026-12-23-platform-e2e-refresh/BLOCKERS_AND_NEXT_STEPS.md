# Blockers and dependency-ordered next steps

## P0 — establish reproducible engineering environment

1. Use Node.js `24.15.0` and npm `11+`; do not change `.nvmrc`, `.node-version` or `engine-strict` to work around this host.
2. In a clean, verified Git checkout, compare archive revision `93ebe649efa17fc12aae32fcf81585568f7a3639` with the live `main` tip and preserve any newer changes.
3. Run the repository's safe installation workflow and install root/backend/frontend dependencies from the committed lockfiles.
4. Verify `pino`, `vite` and backend Jest are actually installed; these are currently declared/locked but absent from this extracted environment.
5. Re-run backend/frontend builds, complete CI including Jest/Vitest, lint, formatting and syntax/import gates.

## P1 — data-backed institutional and financial proof

1. Connect an isolated MongoDB replica-set test environment and Redis.
2. Complete an approved institution/KYB journey and idempotent tenant provisioning.
3. Complete one new-member identity/consent journey.
4. Exercise distinct SACCO, VSLA, Chama, ROSCA and cooperative rules with tenant-isolated fixtures.
5. Configure the canonical group financial account; keep `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED` fail-closed when absent.
6. Execute a provider sandbox payment path through authenticated callback/status inquiry, settlement evidence, balanced ledger journal, reconciliation and truthful receipt. Preserve UNKNOWN on timeouts.

## P2 — browser and channel operations

1. Execute authenticated Playwright journeys for every authorized active dashboard; desktop/tablet/mobile; light/dark; keyboard; Arabic RTL; loading/empty/error/permission states.
2. Complete offline browser/service-worker restart, device revocation, two-device concurrency, batch retry and conflict E2E with Mongo-backed sync.
3. Complete USSD callback replay/session/Redis recovery tests and provider operator UAT before enabling any live provider or financial menu.
4. Complete TITechChat Redis Socket.IO adapter and authenticated two-user browser E2E.

## P3 — vertical products and external authorities

1. MindCare: establish authorized facilities/professionals, safeguarding, data-sharing, consent, clinical governance and emergency referral responsibility before clinical functions.
2. UbuntuFloat: verify provider agent IDs and balances, signed provider/agent contracts, liquidity controls and independent licensed lender authority before live float/credit/repayment.
3. Refugee/host inclusion and insurer workflows: verify partner mandate, lawful basis, data-sharing agreements and insurer distribution/underwriting authorization; do not infer insurance licensing from software functionality.
4. Complete PDM/Emyooga, EduFinance, Payroll, Agriculture and donation/faith workflows through their own approved operational evidence.
5. Complete language human review, especially financial/legal strings, and visual RTL acceptance.
6. Verify backups/restore, production secret configuration, monitoring, incident response and rollback; obtain authorized pilot acceptance and production release approval.

## Stop conditions

Never enable live-money operations, production provider adapters, credit, clinical services, insurance distribution or regulatory/partner workflows merely to make a dashboard visible. Never mark provider acceptance as settlement. Do not post to the ledger without verified settlement evidence and required account mapping. Keep `productionApproved=false` until independent evidence and authorized approval satisfy all applicable gates.
