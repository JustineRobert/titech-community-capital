# Institutional operating journey integration

The read-only flow is mounted within the existing `PlatformHomePage` and does not create a new route or backend API.

| Stage | Required business journey | Implementation truth
|---|---|---|
| 1 | Institution application → KYB → approval → tenant provisioning | Target workflow displayed; full authorized journey not proven.
| 2 | SACCO / VSLA / Chama / ROSCA / cooperative group formation | Existing group functionality and policy foundations exist; not all lifecycle types are E2E proven.
| 3 | Invitation → registration → verification → consent → approval | Existing member/onboarding foundations; complete authenticated flow remains blocked/not proven.
| 4 | Group policy → mapped financial account → authorization | Must use canonical account authority; mapping and end-to-end authorization must be proven.
| 5 | Contribution → payment → settlement → ledger → reconciliation | Explicit critical proof gate. Provider acceptance is not settlement, and ambiguous outcome is not success.
| 6 | Monitoring → reporting → support → audit → acceptance | Requires operational records, evidence, support capacity and authorized pilot acceptance.

This component has no status polling, completion toggles, write calls, balances, payments or settlement assertions. Copy explicitly distinguishes a target workflow from live operational status.
