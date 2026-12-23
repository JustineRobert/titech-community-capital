# Source identity and provenance

**Assessment date:** 23 December 2026  
**Input:** `titech-community-capital-main.zip`  
**Archive SHA-256:** `c5c6b63ac551b34c31cb547568d0edf533cd85f2d6d721ea6c6a04a9e59b1283`  
**ZIP entry count:** 5651  
**Embedded revision marker:** `93ebe649efa17fc12aae32fcf81585568f7a3639`

## Verified archive revision

The uploaded ZIP contains a 40-character ZIP archive comment: `93ebe649efa17fc12aae32fcf81585568f7a3639`. This is not merely inferred from the folder name: the corresponding GitHub commit page is publicly reachable and identifies commit `93ebe649efa17fc12aae32fcf81585568f7a3639` with message `feat(platform): expand enterprise readiness evidence and localization coverage`; it identifies `d65fb64` as the parent commit:

https://github.com/JustineRobert/titech-community-capital/commit/93ebe649efa17fc12aae32fcf81585568f7a3639

This corrects earlier archive-local notes in the repository that described a similar ZIP as having no commit marker. Those earlier dated records remain historical records and are not rewritten.

## What is and is not established

| Item | Finding |
|---|---|
| Uploaded archive content | Inspected and extracted successfully |
| Archive checksum | `c5c6b63ac551b34c31cb547568d0edf533cd85f2d6d721ea6c6a04a9e59b1283` |
| Archive revision marker | `93ebe649efa17fc12aae32fcf81585568f7a3639` |
| Public GitHub commit object | Verified at the permalink above |
| Parent commit | `d65fb64` (short identifier as displayed on GitHub) |
| Local `.git` directory | Absent; the ZIP extraction is not a Git working tree |
| Local branch / HEAD / dirty state | Not available from this archive |
| Current remote `refs/heads/main` pointer | Not independently refreshed; `git ls-remote` failed because this host could not resolve `github.com` |
| Vercel deployed SHA | Unknown |
| Render deployed SHA | Unknown |
| Application runtime SHA matching deployments | Not established |

The uploaded snapshot is the archive revision identified above. A source archive cannot by itself prove which commit is currently deployed or whether a later `main` commit exists.

## Runtime contract

| Check | Observed | Required | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| `.nvmrc` | `24.15.0` | `24.15.0` | PASS |
| `.node-version` | `24.15.0` | `24.15.0` | PASS |
| `.npmrc` | `engine-strict=true` | strict engine policy | PASS |
| root/backend/frontend `node_modules` | absent | installed | BLOCKED |
| backend `pino` | manifest + lockfile declaration | installed dependency | DECLARED, NOT INSTALLED |
| frontend `vite` | manifest + lockfile declaration | installed dependency | DECLARED, NOT INSTALLED |
| backend Jest | package test script expects it | installed test runner | NOT INSTALLED |

No clean install was run because the available Node/npm versions violate the repository's strict engine requirement. Do not “fix” this by downgrading the repository runtime contract or by installing with engine checks bypassed.
