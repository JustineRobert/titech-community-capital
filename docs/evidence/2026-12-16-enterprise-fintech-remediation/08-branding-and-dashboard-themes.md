# 08 — Official identity, theme and dashboard assurance

## Current approved identity

- Product: **TITech Community Capital**
- Registered organization: **TITECH CAPITAL - SMC LTD**
- Tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Owner-supplied ERN: `80049233029029`
- Owner-supplied email: `titechcapital@gmail.com`
- Owner-supplied telephone: `+256782397907`
- Owner-supplied WhatsApp: `+256772123546`
- Postal correspondence: `P.O. Box 601200`

The company details above are treated as owner-provided profile data, not independently authenticated registry evidence. P.O. Box is postal correspondence, not a registered-office assertion.

## Theme preservation

The official theme source was inspected in `branding/BRAND_MANIFEST.json`, `branding/TITECH_OFFICIAL_THEME.json` and the existing frontend branding implementation. The source palette remains:

`#0030A0`, `#0058D8`, `#0066E8`, `#00B8F8`, `#008000`, `#A8F000`, `#F8D800`, `#082B67`, `#FFFFFF`.

The current circular logo, semantic design tokens and light/dark theme architecture were preserved. No competing palette or hard-coded non-brand palette was introduced by this increment. The Reports and Chat changes continue to use the existing shared theme styling.

## Executed checks

- `node scripts/official-theme-audit.mjs` — PASS, **25 checks**; 96 CSS files scanned; 17 Dashboard theme contracts; no non-brand fixed official palette occurrences reported.
- `node scripts/organization-profile-gate.mjs` — PASS, **14 checks**.
- `node scripts/official-company-contact-gate.mjs` — PASS, **9 checks**.

These are repository source/audit gates. They are not a visual screenshot comparison, full frontend build, axe/WCAG audit or browser verification at desktop/tablet/mobile widths. Those remain blocked by the unavailable supported runtime/dependencies and services.

## Tagline conflict resolution

Several supplied historical prompt fragments contain `BUILD LESS. PROVE MORE.`. The latest explicit instruction in this request establishes **Community Finance. Stronger Together.** as the active tagline. Historical documents were preserved rather than rewritten; the active platform identity uses the latest approved tagline.
