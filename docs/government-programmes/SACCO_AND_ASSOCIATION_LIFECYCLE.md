# SACCO and Association Lifecycle

Supported organisation draft types:

- PDM: `PDM_SACCO`, `ENTERPRISE_GROUP`, `COMMUNITY_GROUP`, `COOPERATIVE`.
- Emyooga: `EMYOOGA_ASSOCIATION`, `EMYOOGA_SACCO`.

A submitted organisation must be reviewed by a different actor than its creator. Verification records a decision, reviewer, timestamp and reason and writes canonical audit evidence in the same transaction.

This release stores registration references, district/parish codes, membership count and evidence references. It does not yet validate the Registrar of Cooperative Societies record, bylaws, committees, mandates, fit-and-proper status, authorized signatories, annual returns or governance meetings. Those workflows require the correct current legal requirements and partner/registrar evidence; a TITech status of VERIFIED is only internal document review and must not be represented as government registration.
