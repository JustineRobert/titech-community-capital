# Source and deployment identity record — 19 December 2026

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Owner-supplied organization record:** ERN 80049233029029 · titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200.  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com


## Input artifact

| Field | Observed value |
|---|---|
| Uploaded archive | `titech-community-capital-main.zip` |
| SHA-256 of actual uploaded bytes | `02fe8bee9026a2d47889b3fee88ddf45b18e46d7a35bdb13db34b087317dbda2` |
| ZIP comment | `cb1bd2e91e51c036069892974dc733bbaefab84c` |
| Archive entries | 5,552 |
| Regular files | 4,800 |
| Zero-byte files | 201 |
| Embedded `.git` directory | Absent |
| Unsafe archive paths or symlinks | None found by archive inspection |

The ZIP comment is archive metadata only. It is not independently verified Git ancestry, a remote branch identifier or proof that the upload corresponds to the current `main` branch.

## Historical identity discrepancies

The supplied master execution prompt references two different commit identities (`cb1bd2e91e51c036069892974dc733bbaefab84c` and `15c875f3398daa40d2b6b69f2be26699b1719cac`) and two archive hashes, the actual `02fe8bee...` value and another recorded value beginning `fa204a5c`. The uploaded ZIP's computed hash and comment were freshly measured from the actual bytes and match neither a proof of the current remote branch nor a way to reconcile those earlier notes. The embedded December change report claims the `fa204a5c...` archive and `15c875...` commit; this is preserved as historical source text, not adopted as the current source identity.

## Remote and deployment checks

| Target | Result | Consequence |
|---|---|---|
| `git ls-remote` for GitHub `main` | Could not resolve/connect to `github.com` (DNS/network unavailable). | Current remote SHA, branch movement and ancestry are unknown. |
| Local Git metadata | No `.git` directory in upload. | Local branch, HEAD, staged/unstaged status and remote tracking cannot be read. |
| Vercel frontend deployment | Direct live inspection/source identity could not be verified in this environment. | Deployed frontend SHA, build and runtime status remain unknown. |
| Render backend deployment | Direct live inspection/source identity could not be verified in this environment. | Deployed backend SHA, build and health/readiness status remain unknown. |
| Provider sandboxes/portals | No authenticated merchant/provider environment supplied. | No provider UAT, signed callback or settlement verification is claimed. |

Public search snippets are not accepted as evidence of the latest GitHub `main`, deployed source SHA or current application state.

## Package relationship

The downloadable update is an overlay on the uploaded archive as received. It is not a fresh clone, a Git commit or an independently proven mirror of the live service. Review and reconcile it against a fresh remote clone before merging. No existing user work in the uploaded snapshot was deleted.

