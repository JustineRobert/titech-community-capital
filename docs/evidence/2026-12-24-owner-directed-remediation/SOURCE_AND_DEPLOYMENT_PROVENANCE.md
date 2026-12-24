# Source and deployment provenance — 24 December 2026

## Uploaded source snapshot

| Item | Observed value |
|---|---|
| Uploaded file | `titech-community-capital-main.zip` |
| Archive SHA-256 | `7d0dd916ef3f6f7eea2347119ec54206564b412aada72d807ebc7113703a06b1` |
| ZIP comment / embedded revision marker | `7ce44eb15c670effd6b48fb0a0d06552a48f5f51` |
| Public GitHub commit | [7ce44eb](https://github.com/JustineRobert/titech-community-capital/commit/7ce44eb15c670effd6b48fb0a0d06552a48f5f51) |
| Public commit description | `docs: document December 23 platform E2E refresh and release evidence` |
| Parent shown on public commit | `93ebe64` |
| Extracted files | 4,892 regular files |
| `.git` directory | Not present in the ZIP |

The public GitHub commit page resolves the archive's embedded marker to commit `7ce44eb…` and shows `93ebe64` as its parent. The archive's root README and previous change report contain earlier 23 December source notes for the parent revision and a different archive hash; those notes are historical and are superseded for this supplied ZIP by the hash and marker above.

The ZIP comment is an archive metadata marker. Because the ZIP does not contain `.git`, there is no local object database, branch pointer, or working-tree history with which to prove a complete tree comparison against GitHub.

## GitHub `main`

- Repository: https://github.com/JustineRobert/titech-community-capital
- The public repository page identifies `main` as the default branch.
- `git ls-remote https://github.com/JustineRobert/titech-community-capital.git refs/heads/main` could not complete from this execution environment because DNS resolution for `github.com` failed.
- The current `refs/heads/main` tip is therefore **NOT VERIFIED** in this run. Do not treat the archive marker as proof that it is still the current branch tip.
- No Git commit, push, branch update, pull request, merge or remote write was performed.

## Vercel and Render

| Target | Verification result |
|---|---|
| Vercel homepage | Public HTML shell returned “JavaScript is required”; this does not prove that the React application booted or that authenticated routes work. |
| Vercel deployed SHA | NOT VERIFIED |
| Render `/api/v1/health` | Could not be retrieved through the available web session; status NOT VERIFIED, not assumed down. |
| Render `/api/v1/ready` | Could not be retrieved through the available web session; status NOT VERIFIED, not assumed down. |
| Render deployed SHA | NOT VERIFIED |
| Post-deployment browser E2E | NOT RUN |

No deployment was initiated. No live service configuration, secret, or environment variable was modified.

## Local runtime baseline

| Item | Observed | Required by repository |
|---|---:|---:|
| Node.js | `v22.16.0` | `>=24.15.0` (pinned `.nvmrc` and `.node-version`: `24.15.0`) |
| npm | `10.9.2` | `>=11.0.0` |
| root `node_modules` | absent | install from lockfile |
| backend `node_modules` | absent | install from lockfile |
| frontend `node_modules` | absent | install from lockfile |

A clean install was not attempted because the current runtime violates the repository's `engine-strict=true` contract and external network/DNS was unavailable.
