# Environment-variable inventory — names only

No live environment values were read or copied. Do not put secrets in this file.

| Variable / group | Classification | Handling |
|---|---|---|
| `NODE_VERSION` | Deployment runtime override | If present in Render, it must satisfy Node >=24.15.0; review precedence before deploy |
| `TITECH_HOSTED_BUILD` | Build-time opt-in | Inline `=1` only in isolated Render Build Command; do not set as a general always-on app feature |
| `RENDER`, `RENDER_SERVICE_ID` | Hosting-provided marker | Used by installer policy to recognize Render build environment |
| `PORT`, `HOST` | Runtime transport | Use Render-provided `PORT`; bind `0.0.0.0` |
| `MONGODB_URI` | Mandatory infrastructure secret | Supply via deployment secret store; never log or commit |
| `REDIS_URL` | Infrastructure configuration/secret | Supply via deployment secret store where required |
| JWT access/refresh secrets | Mandatory authentication secrets | Secret manager only; never log or expose to frontend |
| CORS/cookie/CSRF/security flags | Security configuration | Validate by environment; fail closed in production |
| `TITECH_FAITH_GIVING_ENABLED` | Feature flag | Default false; no production activation from this remediation |
| MTN/Airtel/bank/insurer/pension provider credentials | Optional external integration secrets | Remain disabled until partner authorization, credential verification and UAT |
| `TITECH_API_ORIGIN` | Server-only Vercel API origin | HTTPS origin; never use `VITE_` prefix or accept browser-selected host |

Exact mandatory/optional status for all production variables requires the canonical backend environment validator and the actual Render/Vercel service environment to be reviewed together.
