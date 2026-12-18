# Source and deployment identity — 18 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; not independently registry-verified here)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com  


## Supplied source snapshot

- Uploaded archive: `titech-community-capital-main.zip`
- Archive SHA-256: `3b1a5c5393e4f05e763e8e35ef31227025c7f3e3dafdca13748a542202b77ddc`
- ZIP comment: `bc6b03969792cdcdf6a4332c957ccf9b4d9cd3c6` (archive metadata only; **not** a Git commit SHA)
- `.git` metadata: absent; local branch, HEAD, remote-tracking state, ancestry and exact working-tree Git status cannot be determined from this ZIP.
- The archive was not assumed to be byte-for-byte identical to GitHub `main`.

## Public remote observation

A public GitHub page observed on 18 December 2026 showed the repository's branch as `main`; the current commit detail page displayed short identifier `bc6b039`, titled `feat(platform): harden bootstrap and enterprise release verification`. The full 40-character SHA/API response could not be retrieved in this environment. Treat `bc6b039` as a short public-page observation only, not proof that the supplied ZIP was created from that commit or that this worktree is synchronized with it.

## Runtime and deployment observations

- Required repository runtime: Node.js `24.15.0` and npm `11+` (also recorded in `.nvmrc` and `.node-version`).
- Actual available runtime: Node.js `22.16.0`, npm `10.9.2`; not supported for final build/CI certification.
- No `node_modules` tree is included in the input archive; network/package installation was unavailable in this execution environment.
- Vercel frontend URL responded with its JavaScript-required application shell. This proves only that a shell page was served; it does not verify login, API integration, a routed workflow, or a deployed source SHA.
- Render backend health/readiness could not be retrieved from this environment; `/api/v1/health` and `/api/v1/ready` remain **NOT VERIFIED**.
- Vercel deployment SHA: unknown / not verified. Render deployment SHA: unknown / not verified.
- No GitHub commit, push, pull request, Vercel deployment, Render deployment or production-money transaction was performed or claimed.

## Consequence

This is an archive-local remediation package. Before merging, compare it with current remote `main`, resolve conflicts, and replay changes against the intended commit. Do not deploy this ZIP blindly as a substitute for source synchronization.
