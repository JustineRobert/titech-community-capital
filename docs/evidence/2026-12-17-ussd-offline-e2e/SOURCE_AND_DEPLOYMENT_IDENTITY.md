# Source and deployment identity

| Item | Finding | Evidence / limitation |
|---|---|---|
| Repository metadata | URL is declared in package metadata | Remote access and Git checkout are not supplied by the ZIP |
| Source archive | SHA-256 `16bd8a53b5f8b0688b5ec71fe8ff86007036ba76dc000ea9a90517177edb06e2` | Calculated from the supplied ZIP |
| ZIP comment | `66ba9bbc8004d33aab73eae79d8024611bb54411` | Archive metadata only; not verified as Git SHA |
| Local Git checkout | Not present | `.git` directory absent; `git status` fails |
| Remote `main` | NOT VERIFIED | Requires authenticated/available remote Git inspection |
| Vercel frontend | `https://titech-community-capital.vercel.app/` | Deployment identity/SHA not verified in this local execution |
| Render backend | `https://titech-community-capital.onrender.com/` | Deployment identity/SHA not verified in this local execution |
| Vercel deployed SHA | NOT VERIFIED | No deployment metadata or authorized Vercel connection supplied |
| Render deployed SHA | NOT VERIFIED | No Render deployment metadata/logs or authorized connection supplied |
| Commit/push/PR | NOT PERFORMED | Archive-local changes only |

Never treat the ZIP comment or a file timestamp as a substitute for Git commit identity. Before overlaying these changes onto remote `main`, fetch the latest branch, compare the exact file paths and reconcile any remote changes without resetting or overwriting user work.
