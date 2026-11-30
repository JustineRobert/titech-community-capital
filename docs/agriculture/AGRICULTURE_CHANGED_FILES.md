# Agriculture Changed Files — 30 November 2026

| Path | Change |
|---|---|
| `backend/modules/agriculture/services/agriculture.service.js` | Static resource model allowlist and tenant-scoped full count query |
| `backend/modules/agriculture/controllers/agriculture.controller.js` | List response adds `total` and effective `limit`, while preserving `data` shape |
| `frontend/src/pages/agriculture/AgricultureDashboard.jsx` | Full total consumption, data availability states, API-based readiness status, cancellation and synchronization time |
| `frontend/src/pages/agriculture/AgricultureDashboard.css` | Theme-token visual treatment for status, refresh metadata and mobile layout |
| `scripts/tests/agriculture-dashboard-contract.test.mjs` | New contract regressions for total accuracy and truthful availability |
| `backend/tests/unit/agriculture/agriculture.domain.test.js` | Existing tests reused unchanged |
| `package.json` | Added new dashboard/domain tests to `test:ci` |

No Agriculture model schema, index or migration changed; no data was inserted or modified.
