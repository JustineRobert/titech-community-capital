# Zero-byte file remediation decisions — 9 December 2026

## Measured inventory

- Historical inventory rows: 206
- Current zero-byte files in authored scan scope: 201
- New paths beyond the historical inventory: 0
- Repository `.git` metadata: absent, so tracked/untracked classification and historical file contents cannot be established locally.

| Disposition | Count | Decision |
|---|---:|---|
| `PRESERVE_OWNER_AND_GIT_HISTORY_REVIEW` | 189 | Unresolved: recover Git history and obtain the owning subsystem contract before restore, implementation or deletion. |
| `PRESERVE_EMPTY_PATH_CANONICAL_SUCCESSOR_CONFIRMED` | 10 | Preserve only because a canonical successor/test source is identified; do not duplicate it. |
| `PRESERVE_UNTIL_VERIFIED_BUILD` | 1 | Generated build evidence; only populate after a verified build. |
| `PRESERVE_INTENTIONAL_MARKER` | 1 | Intentional directory marker; preserve empty. |

## Safety decision

No ambiguous payment callback, Airtel adapter, ledger event/repository/policy/validator, resilience bootstrap, authorization policy or security-assurance file was populated with speculative placeholder exports or deleted. Such changes could create competing financial/security authorities or break hidden dynamic consumers. They remain explicit unresolved work, not accepted production-ready functionality.

The 10 `PRESERVE_EMPTY_PATH_CANONICAL_SUCCESSOR_CONFIRMED` rows identify a named non-empty successor or maintained test source in the inventory CSV. This is a narrow source-resolution observation; it is not evidence of a full runtime integration. The empty marker `postman/reports/.gitkeep` remains intentional. `docs/build-artifact-hashes.txt` remains empty until an actual supported production build creates artifacts whose hashes can be measured.

## Regression control

`scripts/zero-byte-regression-gate.mjs` now enforces the exact baseline. It:

- scans the same authored-file scope as the reconciliation inventory;
- does not follow symbolic links;
- excludes `.git`, dependency/build/cache directories and the root generated `reports/` directory;
- fails on any new zero-byte path not present in the exact baseline;
- fails if a baseline path is modified or disappears without the baseline being consciously updated;
- requires each exception to have a status and written reason.

The gate currently reports PASS for 201/201 baseline paths and zero unreviewed additions. This PASS means the no-new-empty-file control works; it does **not** mean the 201 files are resolved.
