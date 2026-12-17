# Source and deployment identity

## Supplied source artifact

- File: `titech-community-capital-main.zip`
- Extracted root: `titech-community-capital-main/`
- ZIP SHA-256: `c02c979550d24720211a37fd54c02b74033c3ad0bca30b80f6ce4c248a29bc1b`
- ZIP comment: `1aa9f06cb4ddfbe1ea33cfb32b2f3567b2265c53`
- `.git` metadata: absent

The ZIP comment is recorded as opaque archive metadata only. It is not treated as proof of a Git commit or remote branch state.

## GitHub

Repository target: `https://github.com/JustineRobert/titech-community-capital`

A read-only `git ls-remote https://github.com/JustineRobert/titech-community-capital.git refs/heads/main` attempt failed because the execution environment could not resolve `github.com`. The archive has no `.git`, so local HEAD, current branch, merge base, dirty state, remote `main` SHA, commit ancestry, PR state and GitHub Actions result cannot be established.

No commit, push, PR, merge or remote source update is claimed.

## Vercel

Production URL: `https://titech-community-capital.vercel.app/`

The available web inspection retrieved a minimal JavaScript-required page shell. This does not execute the React application, authenticate, test API calls, exercise routes or establish the serving commit SHA. Direct container DNS/network access was unavailable, so Playwright live verification was not performed.

## Render

Production URL: `https://titech-community-capital.onrender.com/`

Health candidate: `/api/v1/health`  
Readiness candidate: `/api/v1/ready`

Both endpoints were not retrievable through the available external inspection path, and direct container DNS/network access was unavailable. Their live status, response schema, DB/Redis readiness, deployment ID, serving SHA and runtime logs remain unverified.

## Identity matrix

| Component | Identity established | Result |
|---|---|---|
| Uploaded source | ZIP filename, SHA-256 and comment | PARTIAL — no Git metadata |
| GitHub `main` | No verified remote SHA | BLOCKED — DNS/network |
| Local workspace | Extracted source snapshot; no branch/HEAD | BLOCKED — no `.git` |
| Vercel | Production URL and JavaScript-required shell | PARTIAL — serving SHA/browser behavior unknown |
| Render | Production URL and candidate health/readiness paths | BLOCKED — live endpoints not retrieved |

No source-to-production equivalence is claimed.
