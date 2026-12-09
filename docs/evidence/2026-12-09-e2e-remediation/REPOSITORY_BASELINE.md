# TITech Community Capital — repository baseline

**Execution date:** 9 December 2026  
**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.

## Source identity

- Supplied archive: `titech-community-capital-main.zip`
- Archive SHA-256: `93553fb2fe9488e7e304c4051457b6491707b17ca016711d585b2b9be8b2daf0`
- ZIP embedded revision identifier: `99bdcf6270130f62286b0c0c69b5639abaaf0df0` (the public GitHub commit page for this exact identifier describes the 8 December repository reassessment; this identifies the archive revision, not a locally checked-out branch)
- `.git` directory: absent
- Local Git branch, HEAD, staged/unstaged state: unavailable because this source archive is not a Git checkout
- Remote main equality and ancestry: not verified

## Runtime baseline

| Item | Observed | Required | Result |
|---|---:|---:|---|
| Node.js | 22.16.0 | >=24.15.0 | BLOCKED |
| npm | 10.9.2 | >=11.0.0 | BLOCKED |
| Frontend Vite | not installed | repository lockfile dependency | BLOCKED |
| Frontend Vitest | not installed | repository lockfile dependency | BLOCKED |
| Backend Jest | not installed | repository lockfile dependency | BLOCKED |
| MongoDB replica-set | not configured/available | integration environment | NOT VERIFIED |
| Redis | not configured/available | runtime integration environment | NOT VERIFIED |
| Browser E2E runner | not installed | browser test environment | NOT VERIFIED |

The ZIP is an archive snapshot, not a Git working tree. No destructive Git operations, branch changes, commits, pushes or deployment operations were performed.

## Existing project architecture observed

The tree contains the established React/Vite frontend, Express ESM backend with explicit CommonJS compatibility areas, Mongoose/MongoDB domain models, Redis configuration, authentication/RBAC/tenant boundaries, financial/payment/ledger/reconciliation modules, official branding/theme assets, onboarding modules, BankConnect and dashboard routes. This execution adds one preventive zero-byte CI control and evidence documentation; it does not replace these architectural authorities.
