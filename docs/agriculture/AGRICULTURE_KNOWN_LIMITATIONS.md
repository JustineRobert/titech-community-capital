# Agriculture Known Limitations — 30 November 2026

1. Full institution, administrator, member, group, farmer and producer onboarding was not run end-to-end.
2. The source has multiple Agriculture domain operations but this increment did not implement a complete responsive registry/workspace for every resource.
3. Listing uses bounded pages (maximum 200) and the dashboard now receives full tenant totals; comprehensive query filtering, sorting and pagination are not proven for every entity.
4. Provider settlement confirmation is intentionally disabled until an approved provider adapter and verified settlement evidence exist.
5. No producer payout, double-entry posting, payment receipt or reconciliation E2E is claimed.
6. Offline metadata exists, but offline-created records are not financial finality and complete field synchronization/conflict workflows remain unverified.
7. Insurer/refugee-partner module existence is not approval to distribute products or underwrite/settle claims.
8. The local runner is below required Node/npm and the frontend Vite dependencies are missing.
9. No Git metadata, browser, MongoDB or Redis is supplied by the uploaded archive environment.
