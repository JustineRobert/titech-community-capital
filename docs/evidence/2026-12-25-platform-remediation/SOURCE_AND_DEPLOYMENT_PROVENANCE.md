# Source and deployment provenance — 25 December 2026

## Supplied archive

| Item | Observed value |
|---|---|
| File | `titech-community-capital-main.zip` |
| SHA-256 | `9bb017b9193e676117213a88e6aa103df0a2a4e195972ecbe4292e1e1e8e8f6d` |
| ZIP comment | `96e1e95254d5f046f99e540697f2f89f1cdcb4cb` |
| Regular file entries | 4,905 |
| Directory entries | 771 |
| `.git` directory | Not present |
| Installed dependencies | No `node_modules` directory present |
| Zero-byte baseline | 201 files |

The ZIP comment is recorded as archive metadata only. It is not independently established as a Git commit or the current `main` tip. The latest dated report inside the archive refers to a different ZIP SHA; this execution therefore records the byte-computed SHA of the actual file supplied in this conversation rather than copying a historical SHA from an older report.

## Local execution environment

- Node.js: `v22.16.0`
- npm: `10.9.2`
- Declared repository runtime: Node `>=24.15.0`; npm `>=11.0.0`
- `.nvmrc`: `24.15.0`
- `.node-version`: `24.15.0`
- `.npmrc`: `engine-strict=true`

The runtime preflight correctly fails closed. No clean installation was attempted with an unsupported runtime or without network/package-registry access.

## Git and deployment provenance

- The extracted working directory has no `.git`, so `git status`, local HEAD, branch ancestry and a safe commit/push cannot be established.
- A shell `git ls-remote` attempt could not resolve `github.com` from the execution container.
- The public GitHub repository page is visible and shows the `main` branch, but the current `main` commit SHA was not reliably obtained during this execution.
- The Vercel URL responds with the JavaScript-required shell; the application was not executed in an authenticated browser.
- The Render `/api/v1/health` and `/api/v1/ready` endpoints could not be retrieved in this execution.
- Vercel and Render deployed SHAs remain unknown.

No Git commit, push, PR, merge, deployment, rollback or environment-variable change is claimed.
