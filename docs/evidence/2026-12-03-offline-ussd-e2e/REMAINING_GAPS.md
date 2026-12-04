# Remaining Gaps

## P0 — release blockers

1. Run supported Node 24.15+/npm 11+ clean install, full lint, format, unit suites and frontend/backend builds.
2. Prove real IndexedDB schema upgrade, two-user/two-tenant/device isolation, account switch, logout/login, browser restart and multi-tab concurrency.
3. Define and approve a recovery/retention process for legacy outbox records lacking owner metadata.
4. Complete registered-device key/signature verification and demonstrate durable idempotency and lost-ack replay on actual persistence.
5. Complete MongoDB transaction/ledger/receipt/reconciliation integration and prove financial atomicity.
6. Configure and test actual Redis-backed session lifecycle and provide an injected `ussdChannelService` implementation in the canonical ESM runtime.
7. Obtain and test an actual telecom provider/aggregator contract, shortcode, callback authentication and authorized sandbox.
8. Complete institution application/due diligence/tenant provisioning and distinct SACCO/VSLA/Chama/ROSCA lifecycle E2E; existing archive evidence does not prove this workflow.
9. Complete live provider and insurer partnership/licensing checks where relevant.
10. Obtain independent legal, privacy, security, partner and regulatory approvals for any regulated activity.

## P1 — operational and user-experience

- Add browser-visible diagnostics for quarantined legacy queue records without exposing their payload to another user.
- Complete offline queue conflict and retry UX tests in both themes and on narrow screens.
- Run screenshot baselines and WCAG 2.2 AA keyboard/contrast/assistive-technology review across dashboards, group pages, onboarding and pilot pages.
- Run load, multi-tab, provider timeout and Redis/database outage tests.
- Complete backup/restore and incident response drills.
- Human-review locale translations before enabling financial/legal content in additional languages.

## P2 — product expansion

- Persist complete pilot lifecycle, training and institutional acceptance only after the institution workflow is canonical.
- Complete distinct VSLA share-out, ROSCA payout rotation, Chama cycles and SACCO share/member account mapping without a generic wallet abstraction.
- Connect payment evidence and bank/provider reconciliation only with contracted providers and truthful operational status.

No readiness percentage is calculated from assumed metrics. Missing data remains unknown.
