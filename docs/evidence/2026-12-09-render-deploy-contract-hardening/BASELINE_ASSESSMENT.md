# Baseline assessment — 9 December 2026

## Source provenance

- Input: `/mnt/data/titech-community-capital-main.zip` (owner-uploaded archive).
- SHA-256: `1e1b128aad1d035a5ab42cf7ba340e571b7cb8d082bce1517acbc45504e3ff85`.
- ZIP comment: `334edb8b793333e9825587843e718f26b512b641`; retained as archive metadata only.
- ZIP contains no `.git` directory. No branch, HEAD SHA, remote SHA, working-tree diff or ancestry can be asserted.
- Original archive: 4,432 regular-file entries and 201 zero-byte paths.
- No `node_modules` directories were supplied.

## Runtime

| Item | Observed | Required | Result |
|---|---:|---:|---|
| Node.js | 22.16.0 | >=24.15.0 | BLOCKED |
| npm | 10.9.2 | >=11.0.0 | BLOCKED |
| Root/backend/frontend lockfiles | present, lockfile v3 | reproducible `npm ci` under supported runtime | SOURCE VERIFIED; INSTALL NOT RUN |
| Backend dependencies | absent | installed from backend lockfile | BLOCKED |
| Frontend dependencies | absent | installed from frontend lockfile | BLOCKED |
| Git metadata | absent | actual clone for ancestry verification | NOT AVAILABLE |

## Repository architecture observed

- Root orchestration manifest with independent root/backend/frontend lockfiles.
- Express ESM backend; canonical start target is `backend/server.js`.
- React/Vite frontend; configured Vercel SPA/static deployment and server-only `TITECH_API_ORIGIN` API proxy.
- MongoDB/Mongoose and Redis integration code exists, but services were not reachable in this isolated execution environment.
- Canonical route registry declares `/api/v1/health` and `/api/v1/ready`.
- Official TITech product identity, organization profile, contact data, circular seal, nine-colour token system and light/dark themes are present.

## Network and external access

- `git ls-remote` to GitHub failed because DNS/network access to `github.com` was unavailable from the execution container.
- `curl` to the supplied Render API health URL failed because the Render hostname could not be resolved from the execution container.
- Render dashboard settings, complete logs, environment values and deployment history were not accessible here.
