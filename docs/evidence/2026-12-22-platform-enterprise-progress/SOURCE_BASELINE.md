# Source baseline and provenance

**Assessment timestamp:** 2026-12-22T12:14:00+03:00  
**Uploaded source:** `titech-community-capital-main.zip`  
**SHA-256:** `ddddd298880013b8e1188f6770f6dee862c445af1bedced63317739471bd0aef`  
**Extracted files:** 4,872 regular files  
**Zero-byte files:** 201 (classified by the repository zero-byte audit; do not delete en masse)

## Git provenance

The extracted source directory contains no `.git` directory. Consequently it has no inspectable local branch, HEAD, index, dirty/clean state, commit graph or remote-tracking refs. The archive itself has no ZIP comment carrying a commit marker. The current archive SHA differs from the SHA recorded in an earlier 22 December baseline (`5a698635b8f0c36089c2caac0311166e53d8b525fa931e0ca7465b24af9c38aa`); those records must not be silently conflated.

The earlier baseline also records `d65fb64e9fcefc1539c615c8cfc84080a6909f6a` as an observed source base SHA. This execution did not re-verify that commit as the current GitHub `main` tip. A live `git ls-remote` request could not complete because this environment could not resolve GitHub. Therefore current remote `main` SHA, current branch, local HEAD and ancestry are **NOT VERIFIED**.

No commit, branch, push, PR, merge, tag or deployment was created in this run.

## Runtime and package state

| Check | Observed | Repository requirement | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| `.nvmrc` | `24.15.0` | `24.15.0` | PRESENT |
| `.node-version` | `24.15.0` | `24.15.0` | PRESENT |
| `.npmrc` | `engine-strict=true` | strict runtime | PRESENT |
| root/backend/frontend `node_modules` | absent | installed | NOT INSTALLED |
| backend `pino` | `^10.3.1` in manifest/lock | declared dependency | DECLARED, NOT INSTALLED |
| frontend `vite` | `^8.2.2` in manifest/lock | declared dev dependency | DECLARED, NOT INSTALLED |

A clean install was not run because the available runtime is below the repository's strict engine contract. The build failures below are caused by absent installed dependencies, not by a proven missing `pino` or `vite` manifest declaration.

## Scope and baseline

The source contains substantial existing implementations and guardrails for localization, the official theme, group management, USSD callback handling, an IndexedDB offline outbox, server-side offline synchronization, MindCare discovery/policy and UbuntuFloat agent foundations. Their presence is not equivalent to a database-backed operational workflow or production approval.
