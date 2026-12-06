# TITech Planned Test Contract — Commercial Transaction Revenue

**Original runnable test:** `unit/commercial/transactionRevenue/transactionRevenue.service.test.js`

**Status:** NOT IMPLEMENTED — intentionally removed from Jest discovery because the source file was zero bytes in the supplied repository. No fake test was inserted.

## Required coverage

- selects fee rules deterministically
- calculates fee/revenue entries with currency-safe precision
- enforces idempotent settlement and reversal behavior
- preserves tenant isolation, authorization and audit metadata
- verifies failed/partial settlement recovery contracts

## Acceptance rule

This artifact remains non-executable until the real tests are implemented and verified against the canonical TITech source.

## Remediation disposition — 2026-12-06

The legacy zero-byte `.test.js` entry is superseded by the executable native Node test suite with the matching `.test.mjs` filename in this directory. Run it with `npm run test:commercial:transaction-revenue:native` (or `node --test backend/tests/unit/commercial/transactionRevenue/*.test.mjs`). The suite is included in the root `test:ci` chain. The corresponding `.mjs` suite is the maintained test authority; the zero-byte `.test.js` path is retained for inventory/history reconciliation and is classified as REPLACED, not silently deleted.
