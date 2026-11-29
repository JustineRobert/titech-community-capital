# SaaS Billing Financial Controls

## Monetary representation

Authoritative values are integer minor-unit decimal strings plus explicit ISO currency. JavaScript `Number` is rejected for monetary input. Addition/multiplication is performed with integer-safe/BigInt helpers and bounded decimal strings. Currency totals remain separated; no UGX/USD summation is permitted.

## Evidence chain

Maintain the distinctions: invoice issued; payment request; provider attempt; independently verified payment outcome; settlement evidence; allocation; accounting approval; canonical ledger posting. No HTTP 200, browser success state or unverified callback constitutes settlement.

## Snapshot and adjustment policy

Plan version, pricing, entitlement, invoice line, tax and total snapshots are retained. Issued invoice amounts are not silently edited. Post-issue adjustments require a separately implemented and approved credit/debit-note lifecycle.

## Tenant and accounting isolation

Tenant ID is obtained from authenticated server context; billing-account identity is checked against that context. New repository operations apply tenant filters for subscription/invoice access. The new service layer does not post directly to a general ledger. Any approved future accounting action must use the canonical financial-core API and platform-owned account mapping, preserving member/group/loan/community records unchanged.

## Independent approvals

Plan activation requires maker/checker separation. Invoice issuance requires an explicitly approved tax policy. Live provider collection, settlement processing, refund initiation, automated collections and billing-ledger posting require `productionApproved=true`; the current implementation hardcodes this to false. No environment switch can turn production approval on from this module.

## Limitations

The source lacks a database-backed invariant run, canonical billing account mapping, SaaS allocation/refund implementation, financial-core journal mapping, provider settlement and community-ledger non-contamination E2E. Therefore this is a control foundation, not financial-operational approval.
