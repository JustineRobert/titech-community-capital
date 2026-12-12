# Security and Data Protection

## Implemented boundaries

- Routes mounted inside canonical `authenticate` and `tenantAuthorization` middleware.
- Every operation has route-level `requirePermission` action check.
- Service operations derive tenant/actor from trusted request context; caller-supplied tenant fields are not accepted.
- Strict Mongoose schemas and tenant-scoped indexes are defined.
- Programme writes and audit evidence share a MongoDB transaction; unsupported transaction topology fails closed.
- Beneficiary enrolment calls TITech's existing active-consent service and binds consent to the exact member subject, purpose, recipient and category.
- Application/organisation/beneficiary/policy review enforce creator/reviewer separation where applicable.
- No PIN, token, national ID, bank account or raw identity image is stored by these programme records.
- Funding and posting are not enabled.

## Remaining controls

Execute cross-tenant IDOR tests, role-escalation tests, consent withdrawal/expiry tests, upload security and audit-integrity tests against a real database and browser. Provide DPIA, legal basis, controller/processor role, retention schedule, data-subject rights, breach response, cross-border transfer review and third-party processor approvals.

Uganda's Data Protection and Privacy Act and implementing requirements need qualified legal review. This technical implementation does not constitute legal compliance or regulatory approval.
