# 01 — Repository baseline

## Supplied source and Git provenance

- Input: `titech-community-capital-main.zip`.
- SHA-256: `cc84185ad9615f7b4a339c5aac8564ca6d5bca30de02f8f876327d421624b7a3`.
- Extracted project directory: `titech-community-capital-main/`.
- `.git/`: absent.
- `git status --short --branch`: not available; Git reports `fatal: not a git repository`.
- `git branch --show-current`, `git rev-parse HEAD`, `git rev-parse origin/main`, `git log`, and `git remote -v`: cannot be used against this archive.
- A remote lookup could not resolve `github.com` in this execution environment. The public repository page is not a current authoritative Git ref/commit response. No remote SHA is asserted.

The ZIP archive hash is an integrity hash of the provided input artifact, **not** a Git commit SHA.

## Runtime and dependency inventory

| Item | Observed | Required | Result |
|---|---:|---:|---|
| Node.js | `v22.16.0` | `>=24.15.0` | BLOCKED |
| npm | `10.9.2` | `>=11.0.0` | BLOCKED |
| Root/backend/frontend `node_modules` | Not present | Installed deterministic dependencies | BLOCKED |
| MongoDB `127.0.0.1:27017` | Connection refused | Test replica set | BLOCKED |
| Redis `127.0.0.1:6379` | Connection refused | Test Redis instance | BLOCKED |
| Backend `127.0.0.1:5000` | Connection refused | Running Express service | Not running |
| Frontend `127.0.0.1:3000` | Connection refused | Running Vite service | Not running |

The repository package manifests require Node >=24.15.0 and npm >=11. The provided execution host is below both minimums.

## Source landmarks inspected

- Authentication client/context: `frontend/src/services/api.js`, `frontend/src/context/AuthContext.jsx`.
- Reports UI and service: `frontend/src/pages/Reports.jsx`, `backend/services/admin/adminReports.service.js`.
- Reports route registry: `backend/routes/index.js`.
- Reports permission policy: `backend/security/rbacPolicy.js`.
- Chat server/API: `backend/modules/chat/chatAvailability.js`, `backend/modules/chat/chat.routes.js`, `backend/routes/index.js`.
- Chat frontend: `frontend/src/pages/TITechChat.jsx`, `frontend/src/pages/Dashboard.jsx`, `frontend/src/services/chatService.js`.
- Existing group foundations: `backend/modules/groups/`, `backend/modules/onboarding/`, and `frontend/src/pages/onboarding/`.
- Official branding: `branding/BRAND_MANIFEST.json`, `branding/TITECH_OFFICIAL_THEME.json`, `branding/TITECH_ORGANIZATION_PROFILE.json`, `frontend/src/branding/`.
- Deployment manifests: `.github/workflows/`, Render/Vercel files and existing deployment documentation.

## Safety posture

No destructive Git command, reset, force push, branch rewrite, production flag activation or database migration was performed. No credential values were requested or emitted. No production deployment was attempted.
