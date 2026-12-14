# TITechChat source execution evidence — 14 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Input archive:** `titech-community-capital-main.zip`  
**Input archive SHA-256:** `0cda0e5e68f6d5c451e3da1b43a5c23d76025c31e2d4733028ed84cb24c827a7`  
**ZIP comment / archive metadata:** `0c82614832d22a955b452e9bb2b8f6a3a2a5ad10` (not verified as Git commit SHA)

## Repository provenance

- Extracted repository root: `titech-community-capital-main/`.
- `.git` directory: absent.
- Local branch / HEAD / working tree: not available from this ZIP.
- Remote `main` SHA: not verified. A GitHub remote lookup attempt failed because DNS/network resolution to `github.com` was unavailable in the execution environment.
- Push / deployment: not performed or claimed.

## Runtime and dependencies

- Actual Node.js: `v22.16.0`.
- Actual npm: `10.9.2`.
- Repository contract: Node.js `>=24.15.0`, npm `>=11`.
- Dependency installation / `node_modules`: unavailable in this workspace; no clean dependency install was performed.
- MongoDB replica set: not available/connected for this execution.
- Redis: not available/connected for this execution.
- Authenticated browser automation: not available/executed.

## Baseline discovery

The supplied source already contains the canonical Chat API route mount, protected `/chat` workspace, Chat page, tenant-aware Conversation/Message/MessageAudit service, and single canonical Socket.IO server. The prior navigation/route wiring still had a frontend compile-time Chat flag that could hide the item and redirect the protected route. The Chat release gate had two substantive outstanding dependencies: Redis adapter distribution and actual authenticated multi-user browser E2E evidence.

The source also includes initial PDM/Emyooga programme models, routes, services and a frontend programme workspace, but the supplied authoritative platform truth says this is a limited review/funding-request foundation rather than a verified complete government programme lifecycle. Institutional onboarding, SACCO/VSLA/Chama/ROSCA distinct financial lifecycles, financial account mapping, Golden Money Path, provider settlement and persisted pilot lifecycle are not certified as E2E by this increment.

## Current execution result

The exact test and gate outcomes are recorded in `TEST_RESULTS.md` and `RELEASE_DECISION.md`. This source run did not access production secrets or real funds, did not change live deployments, did not enable Chat or other regulated financial capabilities, and did not set `productionApproved=true`.
