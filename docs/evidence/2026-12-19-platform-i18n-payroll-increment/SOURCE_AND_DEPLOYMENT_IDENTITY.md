# Source and deployment identity — 19 December 2026

| Surface | Verified fact | Not established |
|---|---|---|
| Uploaded source ZIP | SHA-256 `fa204a5c7f7192e394016d1908a7f665f50c335ad511f6762839504ae029294e`; ZIP comment `15c875f3398daa40d2b6b69f2be26699b1719cac` | No embedded `.git`, local branch, HEAD, working-tree status or ancestry |
| GitHub source | Public repository page displays branch `main`; public commit permalink for `15c875f3398daa40d2b6b69f2be26699b1719cac` resolves to `feat(platform): advance enterprise EduFinance, payroll and UbuntuFloat` | Latest `main` ref/remote HEAD could not be fetched as a live Git ref; no local git fetch/clone |
| Local working directory | Archive extracted and modified in `/mnt/data/titech-work/titech-community-capital-main` | Not a Git checkout; no claim of source branch or commit created |
| Vercel frontend | `https://titech-community-capital.vercel.app/` responds with JavaScript-required application shell through web inspection | Deployment SHA/ID, authenticated browser execution, API round trips and feature runtime not verified |
| Render backend | Production URLs identified by owner: `https://titech-community-capital.onrender.com`, `/api/v1/health`, `/api/v1/ready` | Both health/readiness responses, deployment ID/SHA, runtime, Mongo/Redis connectivity and API behavior not verified |

## Commands and observations

- `sha256sum /mnt/data/titech-community-capital-main.zip` → `fa204a5c7f7192e394016d1908a7f665f50c335ad511f6762839504ae029294e`.
- `unzip -z /mnt/data/titech-community-capital-main.zip` → archive comment `15c875f3398daa40d2b6b69f2be26699b1719cac`.
- `test -d .git` → false.
- `git status --short --branch` cannot run as a meaningful repository check because `.git` is absent.
- `node --version` → `v22.16.0`.
- `npm --version` → `10.9.2`.
- `.node-version` / `.nvmrc` → `24.15.0`; `package.json` engines → Node `>=24.15.0`, npm `>=11.0.0`.
- Root/backend/frontend `node_modules` were not present. DNS/outbound access from the execution container was not available to install dependencies or fetch Git refs.

The ZIP comment was independently matched to a GitHub commit permalink. It is the **base commit identity of the uploaded archive**, not a claim that this is the latest current `main` tip. The new local archive is an overlay based on that commit and has no Git commit SHA.
