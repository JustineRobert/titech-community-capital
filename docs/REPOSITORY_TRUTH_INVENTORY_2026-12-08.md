# TITech Community Capital — Repository Truth Inventory (8 December 2026)

## Evidence provenance

- Source: owner-uploaded `titech-community-capital-main.zip`.
- SHA-256 of the uploaded archive bytes: `a210c3eb3d1b58d8cb1ea0987a3c7ccf888ab5946d16cf9b8edb3a32fdb7d33a`.
- The archive contains 4,368 file entries and does not contain a `.git` directory.
- Therefore, it does **not** establish the current remote `main` SHA, branch ancestry, staged/unstaged state, commit history or deployment revision.
- Local execution used Node `v22.16.0` and npm `10.9.2`; repository requirements are Node `>=24.15.0` and npm `>=11.0.0`.

## Snapshot findings

| Measure | Result | Interpretation |
|---|---:|---|
| Original archive file entries | 4,368 | Count before local remediation/report files were added |
| JavaScript/TypeScript-family files parsed by syntax gate | 2,673 | Static parse coverage only |
| Original zero-byte inventory entries | 206 | Historical paths re-scanned and reconciled |
| Zero-byte files after the five documentation restorations | 201 | The remaining files were not deleted or bulk-populated |
| New zero-byte paths outside the historical 206 | 0 | According to the current scan rules |
| Official dashboard roots covered by theme audit | 17 | Theme-contract audit, not browser screenshots |
| Non-brand frontend CSS files checked for shared theme tokens | 87 | Static styling audit |
| Production approval | NO | `productionApproved=false` |

## Zero-byte reconciliation

The original 206 paths reconcile to these dispositions:

| Disposition | Count | Treatment |
|---|---:|---|
| `DOCUMENTATION_AUTHORED_FROM_CANONICAL_CONTRACT` | 5 | Five focused operational guides were written from current repository contracts; they are not represented as recovered historical source |
| `PRESERVE_EMPTY_PATH_CANONICAL_SUCCESSOR_CONFIRMED` | 10 | Keep empty legacy paths because canonical successor/implementation paths were found; do not remove without Git history and owner review |
| `PRESERVE_INTENTIONAL_MARKER` | 1 | Preserve conventional `.gitkeep` marker |
| `PRESERVE_OWNER_AND_GIT_HISTORY_REVIEW` | 189 | Preserve pending actual Git history and owner confirmation; no speculative implementation/deletion |
| `PRESERVE_UNTIL_VERIFIED_BUILD` | 1 | Keep build-hash placeholder empty until a real build artifact can be produced and hashed |
| **Total** | **206** | Every historical path has a recorded disposition |

The inventory is at `docs/evidence/2026-12-08-enterprise-reassessment/ZERO_BYTE_FILE_INVENTORY.csv`. The machine-readable summary is adjacent.

## Static and focused execution evidence

- Official theme audit: PASS.
- Organization profile gate: PASS.
- Official contact/tagline gate: PASS.
- Canonical financial static gate: PASS.
- RBAC source gate: PASS.
- Canonical implementation and hosting contract gates: PASS.
- Syntax gate: PASS (2,673 JS/TS-family files parsed).
- Runtime import audit: PASS with repository-wide legacy import findings; 208 unresolved local-import findings were reported, while the selected canonical financial surface had zero missing local imports and zero mixed-module violations.
- Repository completeness audit: `PASS_WITH_FINDINGS`; 297 missing local-import edges identified by the separate broader audit. These are distinct audit rules/findings and should not be summed or treated as runtime failures without triage.
- Enterprise master gate: `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`; 38 readiness rows, 24 blocking rows, 23 unresolved blockers; production approval false.
- Root `npm run test:ci`: 479 passing test executions across 34 dependency-free batches (0 reported failures and 0 skips) before the chained run stopped at the absent backend Jest executable. Batch executions overlap and are **not** a count of unique test cases.
- Focused native suites are recorded individually in `TEST_EVIDENCE.md` and the adjacent logs.

## Runtime and release limitations

A clean supported-runtime install could not be completed because the environment was below the declared Node/npm requirements and dependencies were absent. The frontend Vite build could not start (`vite: not found`); backend Jest CI could not start (missing `backend/node_modules/jest/bin/jest.js`); frontend Vitest CI could not start (`vitest: not found`). MongoDB/Redis replica-set integration, browser E2E, live provider settlement, bank API, insurer, Zamara, independent security review, backup/restore, rollback, live pilots and production deployment were not verified.

## Conclusion

This snapshot receives a **local, partial remediation** classification only. The source package has no Git provenance and the release gate explicitly remains open. No GitHub push, production deployment, partner approval, regulatory licence or production approval is claimed.
