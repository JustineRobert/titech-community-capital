# Offline Field Operations

The programme module in this release has no bespoke offline queue or field-sync implementation. Do not add a second offline authority. A future implementation must bind to TITech's existing offline/outbox owner after verifying its current API and security contract.

Suitable future non-financial draft activities include household/enterprise assessments, meeting attendance, training records, monitoring visits and document-reference capture. Local drafts must retain stable event IDs, actor/device provenance, tenant and programme references, schema version, capture time, sync state and conflict evidence.

A local draft is not a server-received application. An offline funding or financial instruction is never approved, posted or settled locally. On synchronization, the server rechecks identity, tenant, permissions, policy version, consent status, current membership and idempotency. Device revocation and consent withdrawal must block new writes. Financial conflicts require quarantine and human review, not last-write-wins.
