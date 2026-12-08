# Institutional Pilot Plan — Uganda

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Current release boundary:** This plan is not a pilot authorization. The repository's production approval remains fail-closed until all applicable evidence and approvals are recorded.

## 1. Pilot purpose

Validate a narrowly scoped community-finance workflow with one accountable institution and an agreed participant cohort. Measure the institution's operational outcomes while preserving its existing financial authority, records and approved partner relationships.

A pilot must not be used to imply that TITech has received a financial-services licence, insurer authorization, bank partnership, pension-administration authority, data-protection certification or regulatory endorsement.

## 2. Scope definition

Before configuration, create a signed pilot scope record containing:

- participating legal entity, institution and tenant identifiers;
- business owner, operational owner, compliance contact and escalation contacts;
- participant cohort, groups, branches and products included;
- approved user roles, actions and tenant boundaries;
- permitted data categories, purposes, recipients and retention rules;
- enabled modules, explicitly disabled modules and external dependencies;
- payment, bank, mobile-money, insurer or pension partner responsibilities, where applicable;
- financial account mappings, currencies, limits and approval requirements;
- test cases, baseline measures, acceptance criteria and stop conditions.

Do not expand a pilot scope by implication. A new product, institution, partner, data recipient or regulated activity requires its own review and approval.

## 3. Controlled phases

### Phase A — Discovery and partner alignment

1. Confirm the institution's legal identity and the authority of its representatives.
2. Document the institution's existing operating and accounting processes.
3. Identify the systems that remain authoritative for customer identity, payment execution, settlement, member balances, insurance coverage or pension allocation.
4. Agree data-sharing roles, purposes, contracts and support responsibilities.
5. Record unresolved legal, regulatory, safeguarding and technical questions.

### Phase B — Readiness and configuration

1. Provision or validate the canonical tenant without creating a duplicate institution.
2. Configure institution and group-scoped roles through existing RBAC controls.
3. Validate member import, deduplication, data quality and provenance before migration.
4. Configure financial accounts only from institution-approved mapping evidence. Never invent a default account or route one group's funds through another group's account.
5. Configure consent, maker-checker, audit, retention, backup and incident controls.
6. Keep live provider, bank and insurer capabilities disabled until the partner integration and approval gates are independently satisfied.

### Phase C — Sandbox and user acceptance

1. Use synthetic or appropriately de-identified test data in an isolated environment.
2. Exercise the complete in-scope workflows and negative paths.
3. Verify tenant isolation, role permissions, approval separation and audit records.
4. Test duplicate requests, retries, timeouts, unknown provider outcomes, reversals and reconciliation exceptions.
5. Reconcile test evidence to the canonical financial authority; a successful UI or HTTP response is not proof of settlement.
6. Capture defects, owners, retest evidence and explicit acceptance/rejection.

### Phase D — Supervised pilot decision

A limited live pilot may proceed only after:

- the repository's production approval gate is satisfied by authorized approvers;
- the hosting/runtime, database, Redis, observability, security and backup/restore controls have been verified in the target environment;
- all relevant institution, partner, legal and regulatory approvals are recorded;
- the actual payment/settlement and reconciliation boundaries are signed off;
- participant notices, consent and support channels are approved;
- incident, suspension, rollback and exit procedures are rehearsed.

If any required condition is missing, remain in sandbox or read-only mode. Do not use real money or production personal data to work around a blocked gate.

### Phase E — Evaluation and exit

Compare the agreed baseline with observed results. Document the methodology, sample size, missing data, exceptions, participant feedback and operational burden. Decide to stop, remediate, extend or seek a separately approved expansion. Preserve all required financial and audit records when a pilot is suspended or closed.

## 4. Suggested outcome measures

Agree measurement definitions and baseline values with the institution before the pilot. Depending on scope, measure:

- time to onboard an institution, group and member;
- completeness and correction rate of imported records;
- payment-evidence matching and exception ageing;
- time to prepare institution reports;
- number and age of unresolved reconciliation exceptions;
- support requests and resolution time;
- availability, failed requests and recovery time;
- participant understanding, accessibility and complaints;
- audit-evidence completeness.

Do not set target percentages or claim savings without a measured baseline and documented method. A test result must not be reported as a live operational outcome.

## 5. Refugee and host-community safeguards

Where the institution's approved programme includes refugees and host-community participants, apply the same purpose limitation, accessible notice, security and complaint safeguards. Accept the identity evidence authorized by the responsible programme. Do not infer adverse risk or automatic exclusion from refugee status, nationality, language or absence of a national identity card. Refer eligibility, protection and insurance decisions to their designated authorized owners.

## 6. Pilot stop conditions

Immediately pause the affected capability and escalate when there is suspected cross-tenant exposure, unauthorized access, missing/invalid consent where required, incorrect account mapping, unverified settlement, duplicate posting, audit failure, document malware/integrity failure, provider ambiguity, material reconciliation mismatch, serious participant harm or loss of required infrastructure controls.

Preserve the evidence and financial history. Do not delete records, silently change a posted entry or bypass a failed gate to restore the dashboard.

## 7. Canonical references

- `docs/commercial/pilot-playbook.md`
- `docs/commercial/customer-onboarding-checklist.md`
- `docs/operations/UGANDA_PILOT_RUNBOOK.md`
- `docs/regulatory/pilot-regulatory-control-checklist.md`
- `docs/evidence/sacco-vsla-onboarding/PILOT_OPERATIONAL_RUNBOOK.md`
- `docs/evidence/sacco-vsla-onboarding/RELEASE_DECISION.md`
- `scripts/production-approval-gate.mjs`
