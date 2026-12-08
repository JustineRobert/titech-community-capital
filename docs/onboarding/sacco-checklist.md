# SACCO and Cooperative Institutional Onboarding Checklist

Use this checklist with the institution's authorized representatives. Completion of the checklist does not establish regulatory approval or make TITech the institution's core banking or accounting authority.

## 1. Legal and institutional discovery

- [ ] Confirm the institution's legal name, registration evidence, operating jurisdiction and authorized representatives.
- [ ] Determine the institution's legal/regulatory status and the activities it is authorized to perform; record the independent verification source and date where applicable.
- [ ] Identify the board/management sponsor, operational lead, finance lead, compliance/data-protection contact and technical contact.
- [ ] Agree the TITech product scope, implementation statement of work, contract, data-processing roles and support/escalation responsibilities.
- [ ] Record the institution's existing member, group, savings, lending, accounting, banking and payment systems as applicable sources of truth.

## 2. Tenant, institution and access setup

- [ ] Confirm whether the canonical institution/tenant already exists; do not create a duplicate tenant to bypass an existing record.
- [ ] Verify tenant status and institution ownership before provisioning.
- [ ] Define named users and least-privilege roles using the existing TITech RBAC registry.
- [ ] Separate platform support, institution administration, finance operations, group administration, audit and ordinary-member responsibilities.
- [ ] Enforce institution and group scope on the server; verify direct API/URL access is denied when unauthorized.
- [ ] Enable maker-checker for applicable sensitive actions; prohibit self-approval.
- [ ] Confirm session revocation, secure invitation/reset and audit procedures.

## 3. Group and member data

- [ ] Agree the group lifecycle and the rules for membership, suspension, withdrawal and archival.
- [ ] Define institution-owned identifiers and matching/deduplication rules before imports.
- [ ] Validate source data, required fields, currency, dates, member-to-group assignments and import provenance.
- [ ] Test a small approved sample before full import.
- [ ] Reconcile imported counts and rejected rows; preserve source files and import evidence.
- [ ] Confirm how participant identity evidence and consent are handled under the institution-approved policy, including accepted documents for refugee and host-community participants where relevant.
- [ ] Ensure member exit/archival preserves financial and audit history.

## 4. Financial configuration

- [ ] Obtain the institution-approved chart-of-accounts and mapping specification.
- [ ] Verify each group financial account mapping against authoritative institution evidence.
- [ ] Ensure no group is silently routed to another group's account and no default account is created when mapping is missing.
- [ ] Confirm currency and precision; use integer minor units and explicit currency in financial operations.
- [ ] Define savings/contribution, loan, repayment, fees and reversal policies within the institution's approved scope.
- [ ] Confirm the canonical double-entry ledger, period controls, audit and reconciliation owners.
- [ ] Exercise `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED` and other fail-closed paths.
- [ ] Test idempotency, duplicate events, timeout-to-UNKNOWN behavior, settlement verification, reversal and concurrent processing using synthetic data.

## 5. Payments and reconciliation

- [ ] Identify the authorized bank/mobile-money/payment providers and the institution's contractual access rights.
- [ ] Distinguish manual statement import, sandbox connectivity and live API/SFTP integration.
- [ ] Configure only partner-approved credentials and endpoints through secure environment/secret management.
- [ ] Verify callback authentication, event deduplication, settlement evidence and exception ownership.
- [ ] Confirm that provider acceptance is not treated as settlement and that timeout outcomes remain UNKNOWN until resolved.
- [ ] Reconcile external evidence to canonical TITech transactions without fabricating internal money movements.
- [ ] Keep payment initiation disabled where the provider contract, account mapping or approval evidence is missing.

## 6. Training, operations and support

- [ ] Train institution administrators, finance staff, group officers and support contacts separately.
- [ ] Provide role-specific procedures for approvals, exception handling, reporting, privacy requests and incident escalation.
- [ ] Agree support hours, escalation targets and service boundaries in writing.
- [ ] Confirm backup, restore, retention, audit export and business-continuity responsibilities.
- [ ] Test accessibility and responsive workflows on the devices and connectivity conditions used by participants.

## 7. Pilot acceptance

- [ ] All scope, contract, data and authorization decisions are recorded.
- [ ] Tenant-isolation and role-bypass tests pass in the isolated target environment.
- [ ] Financial configuration and account mapping are approved by the institution.
- [ ] Applicable database-backed, API, browser and financial-path tests pass with evidence.
- [ ] External partner and legal/regulatory approvals are recorded where required.
- [ ] Security, monitoring, incident, backup/restore and rollback controls are verified.
- [ ] Open exceptions and limitations are accepted by named owners.
- [ ] Production approval is recorded by authorized approvers; otherwise the deployment remains sandbox/read-only.

## 8. Canonical references

- `docs/tenant-group-onboarding.md`
- `docs/commercial/customer-onboarding-checklist.md`
- `docs/evidence/sacco-vsla-onboarding/ONBOARDING_WORKFLOW.md`
- `docs/evidence/sacco-vsla-onboarding/API_AND_PERMISSION_MATRIX.md`
- `docs/evidence/sacco-vsla-onboarding/FINANCIAL_INTEGRITY_REPORT.md`
- `docs/evidence/sacco-vsla-onboarding/TENANT_ISOLATION_REPORT.md`
- `docs/evidence/sacco-vsla-onboarding/PILOT_OPERATIONAL_RUNBOOK.md`
