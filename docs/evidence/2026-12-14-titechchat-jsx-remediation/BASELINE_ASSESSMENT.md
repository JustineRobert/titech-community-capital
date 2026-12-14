# Baseline assessment

## Source archive

- Uploaded source: `titech-community-capital-main.zip`
- SHA-256: `0cda0e5e68f6d5c451e3da1b43a5c23d76025c31e2d4733028ed84cb24c827a7`
- ZIP central directory entries: **5,356**
- Extracted regular files: **4,644**
- ZIP comment: `0c82614832d22a955b452e9bb2b8f6a3a2a5ad10`
- `.git` metadata: **absent**

The ZIP comment is recorded as archive metadata only. It is not asserted to be the verified GitHub `main` SHA. No local branch, HEAD, ancestry, clean/dirty status or Git diff can be derived from this archive.

## Remote verification

Repository requested: `https://github.com/JustineRobert/titech-community-capital`  
Branch requested: `main`  
Command attempted: `git ls-remote https://github.com/JustineRobert/titech-community-capital.git refs/heads/main`  
Result: `fatal: unable to access ... Could not resolve host: github.com`.

No remote SHA, push, merge or deployment is claimed.

## Runtime and dependencies

| Requirement | Observed | Declared contract | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| Root dependencies | absent | required for full build | BLOCKED |
| Frontend dependencies | absent | Vite/Vitest required | BLOCKED |
| Backend dependencies | absent | backend ESM dependencies required | BLOCKED |

`npm run check:runtime` was executed and returned BLOCKED. The frontend build could not start because `vite` is not installed. The backend build stopped because package `pino` is unavailable.

## Pre-existing source state

The archive already contains the 14 December government-programme and transaction-export remediation. The canonical programme read routes are mounted behind authentication, tenant authorization and `programmes:read`; programme writes and activation remain separately gated. The canonical savings transaction read router includes the tenant-scoped CSV export route protected by `SAVINGS_VIEW`. This increment re-ran the corresponding programme and export tests; it did not rewrite those services.

The canonical TITechChat REST route, protected workspace route, shared Socket.IO bootstrap, conversation-room authorization and tenant-scoped persistence are present in source. The Chat production gate still blocks the Redis Socket.IO adapter and executed multi-user browser evidence.

## Branding baseline

The official circular logo, nine-colour theme contract, shared semantic light/dark theme runtime and company-contact source were preserved. The existing theme audit confirms 88 CSS files use the token layer and 17 dashboard theme contracts are present. The official active tagline remains **Community Finance. Stronger Together.**
