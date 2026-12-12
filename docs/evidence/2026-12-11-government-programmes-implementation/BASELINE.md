# Baseline — 11 December 2026

- Product: **TITech Community Capital**.
- Registered entity: **TITECH CAPITAL - SMC LTD.**
- Official tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Source ZIP: `titech-community-capital-main.zip`; SHA-256 `6011b42797d807308df9f438248f58856a37e0084027a758c12c0298d9a945ca`.
- Archive entries: 5,221. No embedded `.git` directory.
- No PDM/Emyooga implementation module/active route found in the input archive before this change.
- Runtime in this container: Node 22.16.0/npm 10.9.2, below repo-required Node >=24.15/npm >=11.
- No root/backend/frontend node_modules installed.
- Existing official theme audit after changes: PASS, 88 CSS files, 17 dashboard contracts, nine palette values, zero hard-coded official colors.

The Render incident reported in the user brief cannot be rooted to a precise Render command because the actual service build log/settings were not included. The attempted local Vite build returned status 127 (`vite: not found`) because dependencies were absent. This local result is not evidence that the Render service had the same cause.
