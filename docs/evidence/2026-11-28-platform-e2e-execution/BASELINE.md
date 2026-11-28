# TITech platform execution — source baseline

**Execution date:** 28 November 2026 (Africa/Kampala)  
**Product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Release state:** NOT READY · `productionApproved=false`

## Source artifact

- Input: `titech-community-capital-main.zip`
- SHA-256: `750ff2977c71fc8e4d980cdf427f8ddc64dd4c8c2ae73c2d410e24a64507d955`
- Extracted regular files: 4,175
- `.git` directory: absent
- Git branch, `HEAD`, index and working-tree state: NOT VERIFIABLE from this ZIP
- A ZIP comment contains `8a8beb1b5b29bff7c5d389b254e7715b1069a3b9`; because the archive has no Git metadata, this value is not represented as a verified commit hash.

The uploaded ZIP is the preserved baseline. No remote push, commit, merge, deployment or production database modification was performed.

## Execution environment

| Dependency | Observed | Required / expected | Result |
|---|---:|---:|---|
| Node.js | 22.16.0 | >=24.15.0 | BLOCKED |
| npm | 10.9.2 | >=11.0.0 | BLOCKED |
| Root `node_modules` | absent | lockfile install | BLOCKED |
| Backend `node_modules` | absent | Jest installed | BLOCKED |
| Frontend `node_modules` | absent | Vite/Vitest installed | BLOCKED |
| MongoDB | 127.0.0.1:27017 closed | isolated replica-set test service | BLOCKED |
| Redis | 127.0.0.1:6379 closed | isolated test service | BLOCKED |
| Docker CLI | unavailable | containerized validation as configured | BLOCKED |
| Browser E2E runtime | not installed | Playwright/browser service | BLOCKED |

The repository's declared engine contract was not weakened. Dependency installation was not attempted under an unsupported runtime.

## Baseline identity and visual contract

The source already contains a canonical identity contract with:

- Product: `TITech Community Capital`.
- Organization: `TITECH CAPITAL - SMC LTD`.
- ERN: `80049233029029`.
- Email: `titechcapital@gmail.com`.
- Telephone: `+256782397907`.
- WhatsApp: `+256772123546`.
- Postal correspondence: `P.O. Box 601200`, Clock Tower, Uganda.
- Tagline: `Community Finance. Stronger Together.`
- Nine official palette values, existing circular logo and centralized light/dark themes.

The profile correctly labels the registration certificate as supplied but not independently authenticated and treats the PO Box as correspondence, not a verified registered office. No regulatory or licensing status is inferred from the profile.
