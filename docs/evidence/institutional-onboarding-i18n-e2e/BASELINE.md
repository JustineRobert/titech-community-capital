# TITech Community Capital — current baseline (22 December 2026)

**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied company record:** ERN 80049233029029; titechcapital@gmail.com; +256782397907; WhatsApp +256772123546; P.O. Box 601200.

## Source identity

Uploaded archive `titech-community-capital-main.zip`; SHA-256 `ddddd298880013b8e1188f6770f6dee862c445af1bedced63317739471bd0aef`. The archive includes no `.git` metadata and no commit marker. Current remote GitHub `main` tip, local HEAD/branch and ancestry are NOT VERIFIED in this run. An earlier evidence section asserted `d65fb64e9fcefc1539c615c8cfc84080a6909f6a` as a remote base SHA and recorded archive SHA `5a698...`; the current uploaded ZIP checksum differs and this execution did not re-establish that relationship. Do not present the archive checksum as a Git commit.

## Runtime

Node `v22.16.0`, npm `10.9.2`; required Node `>=24.15.0`, npm `>=11.0.0`. No root/backend/frontend `node_modules`. `pino` and `vite` are already declared in corresponding manifests/lockfiles, but not installed. Clean install not run under unsupported runtime.

## Architecture discovery

- Canonical i18n provider: `frontend/src/i18n/I18nProvider.jsx`; selector: `LanguageSelector.jsx`.
- Existing selectable locales: `en`, `sw`, `fr`, `ar`; each has 790 structural keys; non-English review remains pending.
- Thirteen Ugandan language identifiers are catalogued only, not selectable resources.
- Official theme audit confirms nine colours, 97 non-brand CSS files and 17 shared dashboard/panel/focus contracts.
- Existing group/member/tenant/consent, payment, ledger, reconciliation, RBAC and audit authorities were retained; no parallel authority was added.
- USSD callback route is registered once; its provider and domain-service dependencies remain disabled/not configured.
- Offline IndexedDB outbox and authenticated server sync foundations exist; sync remains capability/readiness gated.
- MindCare is informational/policy-only; UbuntuFloat is controlled agent/position foundation with live money and financing disabled.

## Baseline conclusion

Substantial foundations exist, and selected source/unit/static tests pass. Full KYB/KYC/tenant provisioning, five distinct group lifecycles, provider-settled financial journey, database-backed offline sync, Redis distributed Chat, browser E2E and production deployment remain unverified or blocked. Keep `productionApproved=false`.
