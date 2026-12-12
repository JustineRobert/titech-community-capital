# Baseline — 11 December 2026

- Product: **TITech Community Capital**.
- Registered entity: **TITECH CAPITAL - SMC LTD.**.
- Official tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Input archive: `titech-community-capital-main.zip`.
- Input archive SHA-256: `ceb13b16d632318f5f3af985cc25325045c8e8d4dce8f4478d35954b89c81fd4`.
- ZIP entries: **5277**; extracted regular files before this increment: **4547**.
- `.git` metadata: **absent**. The archive therefore cannot establish a Git commit, branch, ancestry or clean worktree.
- Remote access: direct `git ls-remote` failed because this execution environment could not resolve `github.com`; remote `main` SHA cannot be confirmed.
- Runtime: Node `22.16.0`, npm `10.9.2`; declared minimum is Node `>=24.15.0`, npm `>=11.0.0`.
- Installed project dependencies: none in the supplied worktree.
- Baseline empty files: **201**; no changes were made to those paths.
- Frontend CSS files: **91** total. The official theme audit scans 88 non-brand CSS files and verifies 17 dashboard theme contracts, all nine palette values, light/dark runtime and zero hard-coded official palette colours.
- Root production start contract: `npm start` → `npm run start:backend` → `npm --prefix backend run start` → Node `backend/server.js`. Development remains separate as `npm run dev` → `node scripts/dev.mjs`.

The public GitHub Actions page fetched during this run displayed CI run #124 and deployment run #148 on commit `e0ddbb2`, both failed on 10 December 2026. This is a public workflow-page observation, not a verified remote HEAD or a complete log diagnosis. See the final report for citations and boundary details.
