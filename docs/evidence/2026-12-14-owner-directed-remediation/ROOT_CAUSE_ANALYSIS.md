# Root-cause analysis

## Government-programme 503s

**Confirmed in source:** the `GET /capabilities`, `/catalogue`, `/summary` and `/` discovery handlers were registered with `requireCapabilityFlag('TITECH_GOVERNMENT_PROGRAMMES_ENABLED')`. When that operational flag is false, the middleware denies the request before the catalogue, summary or list controller executes. This is a source-confirmed reason for the discovery endpoints to return a capability-disabled response under the default-off setting.

**Correction:** these read-only routes now require the existing `programmes:read` permission and continue to execute under the canonical authenticated, tenant-scoped router mount. `POST` create/review/submit/funding operations remain behind the operations flag, and activation remains behind a separate external-approval flag.

**Live incident limitation:** the provided 343-byte response body, Render environment flag value and complete original Render logs were not available. Therefore this source finding is not represented as proof of the live service's exact flag value or response body.

## Transaction export 404

**Confirmed in source:** `frontend/src/pages/Transactions.jsx` invoked `GET /api/transactions/export`, while the active savings read router mounted under `/api/transactions` exposed list/account/detail reads but no `/export` handler.

**Correction:** the export handler is now registered in the same router, within its existing authentication and tenant middleware chain. It uses `SAVINGS_VIEW`, tenant-filtered query constraints, bounded filters and a 5,000-row cap. The count and fetch are both checked so the export is not silently truncated if the result set grows. It only reads data and serializes CSV; it does not post journals or mutate balances.

**Live incident limitation:** a signed-in live export was not requested or observed; source route omission is confirmed, but the remote 404 was not reproduced.

## Render exit status 127

**Not confirmed.** No Render dashboard access, build log, exact failing command, effective runtime, or deployed SHA was supplied in the archive. The repository static deployment contract passes. The local `npm run build` fails later in backend ESM import validation because `pino` is not installed in the current dependency-free archive. That local failure must not be presented as the historical Render root cause.
