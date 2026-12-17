# Security and privacy review

## Applied

- Shared field-name policy runs in the browser outbox and server sync service.
- Rejected values are not included in error messages; safe field path/code only.
- Existing owner partitioning uses tenant, authenticated user and device.
- Existing server routes have authentication/tenant/action permission, device and readiness gates.
- Device-service source includes trust, suspension, revocation and signature verification methods.
- Environment templates keep USSD/offline features disabled.

## Residual risks / unverified

- IndexedDB is not encrypted at rest by this implementation.
- Field-name checks do not inspect arbitrary free text, disguised payloads or semantic content.
- Browser same-origin script compromise/XSS can access data in the active origin; local data cannot be remotely wiped reliably when a device is offline.
- No real browser storage, logout/tenant-switch cleanup, device-revocation or XSS test ran.
- No real Redis/MongoDB integration, concurrency, restart, key rotation or signature test ran.
- No independent penetration test or legal/privacy review ran.
- USSD callback provider authentication cannot be proven without a real protocol adapter and authorized test fixtures.

## Required next controls

Review an encryption/key lifecycle design for any sensitive offline use, or keep offline payloads strictly minimal and non-sensitive. Add retention/expiry and sign-out/device revocation cleanup tests. Complete device key binding and server verification with real dependencies. Run tenant/member adversarial tests and a qualified local privacy/legal review. Keep high-risk refugee/asylum and insurer/claims data out of offline storage unless the specific purpose, partner authority, retention, security and consent arrangements are approved.
