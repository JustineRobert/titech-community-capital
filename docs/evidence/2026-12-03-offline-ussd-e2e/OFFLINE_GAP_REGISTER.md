# Offline Gap Register

| ID | Gap / gate | State after this execution | Required closure evidence |
|---|---|---|---|
| OFF-01 | PWA installation and launch | NOT VERIFIED | Supported Node/npm build and browser install test |
| OFF-02 | Offline application shell | NOT VERIFIED | Offline reload and app-shell browser test |
| OFF-03 | Local record survives browser restart | SOURCE PRESENT / NOT VERIFIED | IndexedDB browser restart E2E |
| OFF-04 | Durable outbox ownership and query partition | SOURCE HARDENED; owner helper tests PASS | Real IndexedDB migration + adversarial two-account browser test |
| OFF-05 | Ordered queue persistence and sync | PARTIAL / NOT VERIFIED | Browser + API integration against ready backend |
| OFF-06 | Idempotent replay / lost acknowledgement | BACKEND DESIGN PRESENT / NOT READY | Durable persistence + forced lost-response integration test |
| OFF-07 | Conflict classification and resolution | SOURCE PARTIAL / NOT VERIFIED | Domain-specific concurrent-write tests |
| OFF-08 | Tenant/user/device isolation | CLIENT SOURCE HARDENED; SERVER GATES PRESENT | Multi-tenant/multi-user/device integration and browser tests |
| OFF-09 | Financial safety offline | FAIL-CLOSED | Prove no client settlement; exercise canonical online workflow after approved services ready |
| OFF-10 | Browser E2E and interrupted recovery | NOT RUN | Supported browser stack with network interruption and restart tests |
| OFF-11 | Legacy v1 events without owner metadata | QUARANTINED FROM ACTIVE QUERIES | Approved recovery/export/retention procedure; no auto-reassignment |
| OFF-12 | Local data at-rest protection / retention | NOT VERIFIED | Threat model, data minimization, lifecycle and device compromise review |
| OFF-13 | Cross-tab queue lock | NOT VERIFIED | Two-tab concurrency test and server-side idempotency proof |

## Critical interpretation

Owner scoping closes the client query path for mixed accounts. It does not encrypt IndexedDB, prevent XSS, replace backend authorization or make pending financial operations safe to settle offline.
