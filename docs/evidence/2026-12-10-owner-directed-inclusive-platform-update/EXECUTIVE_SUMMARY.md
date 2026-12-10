# TITech Community Capital — Owner-directed platform update

**Date:** 10 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Repository:** https://github.com/JustineRobert/titech-community-capital

## Executive result

This update applies the user-supplied LinkedIn group to TITech's official organization profile and global application footer, revalidates the already-canonical organization identity and brand theme, and executes targeted verification of inclusive refugee/host-community and insurer workflows. It preserves the existing React/Vite, Express ESM, MongoDB/Mongoose, Redis, authentication, tenant/RBAC, audit and financial-control architecture.

This is an **archive-local, scoped implementation and verification increment**, not a claim that the entire multi-module platform is now enterprise-production complete.

## Implemented in this increment

- Added the owner-provided LinkedIn group URL to `branding/TITECH_ORGANIZATION_PROFILE.json` as user-supplied social-channel data.
- Added the same link to the shared frontend brand profile in `frontend/src/branding/brand.js`.
- Added a separate accessible **Social media** navigation section to the common footer in `frontend/src/components/Footer.jsx`, displaying the LinkedIn icon and linking to the supplied group URL.
- Opened the external link in a new tab with `rel="noopener noreferrer"`.
- Extended `scripts/official-company-contact-gate.mjs` to require the exact URL, profile/source consistency, footer exposure and safe external-link attributes.
- Updated `README.md` and `TITECH_PLATFORM_TRUTH.md` with this dated source-specific result while retaining historical evidence entries.

## Existing capabilities confirmed, not newly invented

- Product identity: **TITech Community Capital**.
- Organization identity: **TITECH CAPITAL - SMC LTD**.
- ERN: `80049233029029`.
- Contacts: `titechcapital@gmail.com`, `+256782397907`, WhatsApp `+256772123546`.
- Postal correspondence address: `P.O. Box 601200` (not represented as a physical or registered office).
- Active tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Official circular logo, nine-colour palette, semantic token architecture, and explicit light/dark theme runtime.
- Inclusive-onboarding page/route and backend refugee-partner, identity and insurance route modules are already present in the supplied source archive.

## Release outcome

**Release status: NOT READY**

The source archive has no `.git` metadata; its relationship to GitHub `main` and Render's deployed SHA cannot be established. The available Node/npm runtime is below the repository requirement and dependencies are absent. Full builds, backend Jest, frontend Vitest, database-backed E2E, browser visual E2E, provider settlement/reconciliation, live insurer integration, partner agreements and legal/regulatory approval are not established. Keep `productionApproved=false` and all live financial/insurer capabilities fail-closed until the documented gates are completed.
