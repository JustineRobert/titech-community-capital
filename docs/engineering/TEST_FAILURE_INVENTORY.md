# TITech test failure inventory — 7 December 2026

This is an evidence-backed inventory for the uploaded source snapshot. The source archive contains no `.git` directory, so the report cannot establish a current branch, remote HEAD, or upstream changes.

| Finding | Evidence in this snapshot | Status |
|---|---|---|
| Backend module strategy | `backend/package.json` is ESM; Stage01D legacy compatibility files used CJS semantics under the ESM package scope | Partially remediated with a narrow CommonJS package scope and explicit `.cjs` filenames |
| Stage01D runner ownership | Stage01D behavioral parity file uses `node:test` but matched Jest `.cjs` patterns | Remediated in configuration/scripts; actual suite execution remains blocked by dependencies and further parity gaps |
| Stage01D config path | Legacy service path did not resolve correctly from the loader's location | Corrected to explicit, repository-relative targets; runtime verification pending |
| Stage01D canonical parity | Current canonical services are dependency-injected classes with a narrower contract than the Stage01D legacy parity contract | OPEN — requires a real adapter/API migration; no fake methods added |
| MongoDB validation | Compose MongoDB health check previously checked only `ping`, which does not prove replica-set transaction readiness | Improved to verify writable primary and replica-set status; Docker unavailable here, so container execution not verified |
| Runtime baseline | Current execution environment is Node `v22.16.0` and npm `10.9.2`, below project baseline | BLOCKED by environment |
| Dependency installation | `npm ci` could not complete because the npm registry was unreachable (`EAI_AGAIN`); Jest and Mongoose are absent from the partial install | BLOCKED by external network/dependency availability |
| Financial tests | Current run: 12 test cases, 11 pass; 1 suite fails to load because `mongoose` is not installed | BLOCKED; do not treat as a product failure or as a pass |
| Financial static gate | 12 canonical files checked | PASS |
| Repository-wide module audit | 2,138 files; 207 unresolved relative `require()` and 345 CommonJS-to-ESM relative boundaries reported | OPEN — broad remediation not attempted in this scoped patch |
| Test discovery audit | 211 test files; 26 empty; 33 planned non-executable specs | OPEN — tests need owner-reviewed implementation or explicit retirement/consolidation |
| Theme audit | 87 CSS files; 17 dashboard roots covered; 0 official palette literals outside token layer; light/dark checks pass | PASS at static-contract level; browser visual E2E not run |
| Company identity/contact audit | Exact product/legal identity, tagline, company inbox, phones and P.O. Box pass the repository gate | PASS at static-contract level |
| Git state / push | Archive export contains no `.git` metadata | NOT AVAILABLE; no commit, branch or remote state asserted |

The current Stage01D Node-native execution runs 10 test cases: the config validation test passes and the other nine fail during canonical service construction because the test dependency graph does not provide the required `BillingRepository`. The commercial aggregate now runs that suite even when Jest is unavailable. See `reports/test-evidence/final-test-commercial.txt`.

## Important distinction

The supplied prompt's historical figures (32/32 integration suites failing, 302 failures/34 passes, eight open handles, and earlier 15/15 financial tests) are reported historical observations only. They were not reproduced in this environment and are not presented as this snapshot's verified baseline.
