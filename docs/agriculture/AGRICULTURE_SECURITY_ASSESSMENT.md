# Agriculture Security Assessment — 30 November 2026

## Source controls observed

- Canonical API mount: authenticated and trusted tenant-authorized.
- Action-specific permissions for read/write/verify/manage/settle.
- Controller derives tenant ObjectId from canonical request context, not JSON payload.
- Resource listing now uses a static allowlist and applies tenant filter to both list and count queries.
- Producer operations validate canonical group, tenant and accepted membership relationships.
- Producer must be active/verified and onboarding-approved for settlement record creation.
- Buyer must be active, verified and compliance-cleared for delivery creation.
- Delivery verification rejects creator self-review and prevents verified quantity exceeding contract quantity.
- Create operations use idempotency keys/payload fingerprints; audit records are written using the canonical audit service.
- Settlement confirmation fails closed pending verified provider evidence.

## Unverified security tests

No API attacker tests, two-tenant data access tests, mass-assignment fuzzing, BSON/NoSQL injection, rate-limit tests, document malware tests, concurrency replay or browser permission-bypass tests were executed specifically for Agriculture in this run. Static RBAC pass is not runtime security certification.

## Required follow-up

Run independent tenant A/B accounts against a real test database; fuzz every `:resource` and identifier; verify authorization at both route and service; test creator self-review, over-contract quantity, idempotency collisions, failed Mongo transactions, provider callback signature and replay protection; review document storage/retention and the insurance consent purpose/withdrawal rules.
