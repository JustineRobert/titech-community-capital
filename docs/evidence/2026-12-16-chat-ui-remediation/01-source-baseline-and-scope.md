# 01 — Source baseline and scope

## Supplied source

- Uploaded archive: `titech-community-capital-main.zip`
- SHA-256: `a5a2e7b499b6657c11f3cd35151e00807cc97511444d00dfefad3f16873e3711`
- ZIP comment: `1ccfc3d49f6e4ebfa40ab2b72b37e03925a5121c` (metadata only; not verified as a Git SHA)
- `.git`: absent
- Installed `node_modules`: absent

The uploaded ZIP is a source snapshot, not an authenticated Git checkout. The GitHub default branch SHA and relation to the live deployments were not established. No push, PR, merge or deployment was performed.

## Exact request constraints retained

- Product: TITech Community Capital.
- Legal organization identity: TITECH CAPITAL - SMC LTD.
- Official tagline: Community Finance. Stronger Together.
- Principle: FINANCIAL CORRECTNESS BEFORE CONVENIENCE.
- Existing circular logo, nine-colour palette, semantic tokens, light/dark theme contracts, 17 dashboard roots, authentication, tenant/RBAC, Redis, JWT/session, audit/payment/ledger/reconciliation authorities remain canonical.

## Scope chosen for direct source change

A code-level mismatch was proven in the active TITechChat route: `TITechChat.jsx` emits BEM classes (`titech-chat__...`) while its stylesheet mainly described the previous class structure; active root `<main>` elements also omitted the page class that hosts the Chat semantic token variables. The changes correct that directly observable defect and add a source regression test. No unsupported legacy SACCO route or payment API was mounted as a shortcut.

## Work deliberately not represented as complete

- GitHub `main` synchronization or live commit provenance.
- Render service configuration or live deployment.
- Full production install/build under Node >=24.15.0/npm >=11.
- MongoDB/Redis runtime and replica-set tests.
- Two-authenticated-user browser E2E, visual snapshots at actual device widths, or live WebSocket delivery.
- Redis Socket.IO adapter installation and validation.
- Airtel Money country-specific authenticated API contract, merchant/UAT credentials, callbacks, settlement or production approval.
- Institution due diligence, KYC, consent, tenant provisioning and SACCO/VSLA/Chama/ROSCA financial lifecycle as a complete browser-verified end-to-end flow.
- Refugee/host-community partner arrangements or insurer appointments/licensing/product/data-sharing approval.

These remain explicit release blockers or external prerequisites, not assumed achievements.
