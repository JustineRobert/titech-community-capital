# Source baseline — 20 December 2026

- Input: `titech-community-capital-main.zip`
- SHA-256: `d9d07f41176bfbb65f10a8c92f7549e4a19f47f7035adf895106bdf1e72e6e0c`
- Archive includes the source snapshot but no `.git` metadata.
- A live GitHub remote lookup was attempted and failed because this environment could not resolve `github.com`; latest `main`, branch ancestry and commit divergence therefore cannot be verified.
- Node: `v22.16.0`; npm: `10.9.2`. Repository contract: Node `>=24.15.0`, npm `>=11.0.0`, strict engine enforcement.
- No project `node_modules` directory was supplied. Build dependency import failed on missing `pino`; the Vite frontend build cannot be certified in this environment.
- No MongoDB, Redis, Docker, authenticated browser runtime, provider sandbox or provider credentials were supplied.
- Preserve the ZIP as the baseline; this change set does not reset or overwrite Git work. No Git commit, push or deployment is claimed.

## Baseline architectural inventory

The archive already includes canonical React/Vite frontend and Express ESM/Mongoose backend code, organization/branding configuration, central semantic theme and light/dark mode, localization resources, institution/group/member foundations, payroll workflow foundations, MindCare discovery/policy foundations and UbuntuFloat agent/float-observation foundations. Existing docs describe important parts as partial or disabled; a source file or passing contract test is not treated as proof of a complete business lifecycle.
