# Security report — source-level checks only

- Static RBAC security gate: PASS.
- Financial static gate: PASS (12 canonical files).
- USSD callback contract: PASS; fail-closed flag/provider allowlist/adapter/domain service required.
- Offline sync route: protected by authenticated tenant middleware, action permission, capability flags, device authentication and readiness checks.
- Offline owner tests: 10/10 PASS; selected sensitive field names are rejected and local event identity/server acknowledgement cannot be rewritten.
- MindCare capability policy: fail-closed; `productionApproved=false`.
- UbuntuFloat capability registry: live provider identities, credit approval, disbursement, repayment and transfer capabilities disabled.

Not performed: adversarial authenticated API/Playwright cross-tenant attacks, Mongo-backed permission tests, penetration testing, browser local storage inspection, real device key compromise/revocation test, Redis multi-instance security, provider callback cryptographic UAT or production secrets audit. Source gates do not replace these tests.
