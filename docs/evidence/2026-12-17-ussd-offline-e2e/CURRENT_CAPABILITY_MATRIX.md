# Current capability matrix

| Capability | Source status | Test evidence | Operational status |
|---|---|---|---|
| Official identity and contact profile | Canonical profile present | Organization 14/14; contacts 9/9 | Configured from owner-supplied data; legal registry accuracy not independently certified |
| Official nine-color theme | Canonical manifest/token runtime present | Theme audit 25/25; 96 CSS; 17/17 dashboard contracts | Source contract passes; browser visual/accessibility verification not run |
| USSD callback route | Canonical ESM provider-neutral route mounted | USSD contract 10/10; USSD gate separately rerun | Disabled; provider registry/adapter and `ussdChannelService` missing/not configured |
| USSD durable sessions | Legacy session files exist outside canonical ESM route | No active runtime test | Not wired/NOT VERIFIED |
| MTN/Airtel USSD adapter | No verified adapter/configuration | No provider UAT | BLOCKED_EXTERNAL |
| Offline IndexedDB outbox | v3 store, owner/idempotency indexes, immutable event hash | Unit tests; no browser IndexedDB test | Source present; data not encrypted at rest |
| Offline payload privacy guard | Shared browser/server field-name guard added | Client and server regression tests pass | Defense-in-depth only; does not inspect free text or encrypt |
| Offline server sync | Injected domain orchestrator and guarded API routes exist | Source contract tests | `NOT_READY` until dependencies are composed and integration tested |
| Offline device trust | Device registration/signature service source exists | Contract tests only | Not operationally verified |
| Offline financial operations | Fail-closed transaction boundary checks present | Unit/source contract only | Disabled; no offline settlement/posting |
| Cross-channel deduplication | Event/idempotency source designs exist | No full cross-channel E2E | NOT VERIFIED |
| Database/Redis sync persistence | Required dependencies documented | No live database/Redis test | BLOCKED_ENVIRONMENT |
| Browser PWA E2E | Service worker/outbox source present | Not run | NOT VERIFIED |
| Production approval | Approval gate exists | approval gates not satisfied | `productionApproved=false` |
