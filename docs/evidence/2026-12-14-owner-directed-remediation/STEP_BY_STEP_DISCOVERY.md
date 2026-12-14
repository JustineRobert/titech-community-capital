# Step-by-step folder discovery and verification path

1. **Repository root:** read `package.json`, `.nvmrc`, `.node-version`, `.npmrc` and lockfiles to establish start/build/runtime contracts.
2. **`backend/modules/government-programmes/`:** inspect the canonical router/controller/service. Separate public-to-authorized-tenant read-only discovery from operational mutation gates.
3. **`backend/routes/`:** trace the `/api/transactions` mount and confirm the savings read router is behind existing auth + tenant middleware; add `/export` within that router.
4. **`backend/utils/`:** keep the CSV serializer a narrow pure utility, not a second transaction authority.
5. **`frontend/src/pages/`:** follow real consumers in `GovernmentProgrammesPage.jsx` and `Transactions.jsx`; make read-only state and export filter intent visible to the client.
6. **`backend/tests/` and `scripts/tests/`:** test serializer and static API contract edges; run them directly using Node's native test runner.
7. **`scripts/` and `reports/`:** run the repository's official brand, organization, zero-byte, deployment, security, financial, RBAC and host contract gates; retain generated JSON reports.
8. **`docs/evidence/2026-12-14-owner-directed-remediation/`:** review the detailed findings, raw command logs, JSON baseline, changed-file manifest, zero-byte inventory and release decision.

The source delta was confirmed by extracting the original ZIP separately and comparing SHA-256 hashes, so it identifies exactly the files changed by this local execution rather than conflating earlier historical modifications included in the uploaded archive.
