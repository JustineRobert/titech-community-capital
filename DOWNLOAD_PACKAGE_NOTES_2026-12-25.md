# TITech Community Capital — Download package notes

**Package date:** 25 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## What this package contains

This ZIP is built from the repository archive supplied in this conversation, with its pre-existing 25 December documentation/evidence retained. The source-level change made while preparing this package is deliberately narrow:

1. `frontend/src/components/Footer.jsx` now renders the official LinkedIn destination with a visible **LinkedIn Group** label rather than an icon-only link. It preserves the configured LinkedIn URL, accessible name, `target="_blank"` and `rel="noopener noreferrer"`.
2. `frontend/src/components/Footer.css` adds the corresponding text-link sizing, spacing and typography using the existing footer component style and semantic color tokens.
3. `scripts/official-company-contact-gate.mjs` now protects the visible label and CSS hook with a regression assertion.
4. `reports/official-company-contact-gate.json` and `reports/official-theme-audit.json` are generated source-gate outputs.

The shared official nine-colour palette, semantic light/dark theme system and existing dashboard theme bridge were preserved. The repository contains 17 dashboard theme contracts; that is source/theme coverage, not proof that 17 dashboards have complete operational APIs or authenticated browser E2E journeys.

## Focused checks executed for this package

| Check | Result |
|---|---|
| `node scripts/official-theme-audit.mjs` | PASS |
| `node scripts/organization-profile-gate.mjs` | PASS |
| `node --test scripts/organization-profile-gate.test.mjs` | PASS — 1/1 |
| `node --test scripts/official-company-contact-gate.test.mjs` | PASS — 1/1 |
| `node --test scripts/tests/core-dashboard-brand-contract.test.mjs` | PASS — 7/7 |
| Contact/identity/LinkedIn source gate | PASS — 9/9 checks |

These focused checks do not constitute a full build, full CI run, authenticated production browser test or financial pilot acceptance. The existing 25 December report and `docs/evidence/2026-12-25-platform-remediation/` record broader test attempts and the remaining blockers.

## Provenance and limitations

- Input archive SHA-256: `cd896c7c02778e71136ff11fa48eac14cf4b49f3ab69efee8f9e041a24852862`.
- Input ZIP comment: `30ca7e7ec95f1c1a3025734ccf5df87694e6a3a5`. This is archive metadata only; it is **not** treated as a verified Git commit SHA.
- The supplied archive has no `.git` directory. Therefore this package cannot prove local branch ancestry, the current remote `main` SHA, or whether Vercel/Render deploy this exact source.
- No commit, push, pull request, Vercel deployment, Render deployment or production configuration change was made.
- Keep `productionApproved=false`. Provider UAT, external settlement/reconciliation, authenticated multi-role dashboard E2E, institutional pilot acceptance, human-reviewed language approval, and relevant partner/regulatory approvals remain outstanding as documented in the evidence directory.

## Extract

Extract the ZIP into a new folder, preserve hidden files, use Node.js `24.15.0` or later and npm `11` or later, then follow the repository's existing setup instructions. Do not replace an active working copy without first backing up local changes.
