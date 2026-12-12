# Implementation Gap Register

## 11 December 2026 — application approval hardening update

The approval and funding-request path now revalidates the active programme status, current verified policy reference/version, tenant/programme-scoped applicant verification, approved-amount bounds and required reviewer attestations. Application transitions use the explicit transition map. Focused evidence is recorded in `docs/evidence/2026-12-11-application-approval-revalidation/`.

This closes a source-level gap in stale-applicant/policy checks, but does **not** close the integration requirement: the updated queries have not yet been exercised against a transaction-capable MongoDB replica set, two independent tenants or a real browser E2E workflow. Existing GP-003, GP-004, GP-005, GP-010, GP-011 and GP-015 remain open, as do the other documented programme-breadth requirements.

| ID | Priority | Gap | Impact | Required next work | Release block |
|---|---|---|---|---|---|
| GP-001 | P0 | Repository archive has no Git metadata | Cannot verify upstream SHA or safely push | Work from authenticated Git checkout; compare `main` and preserve working tree | Yes |
| GP-002 | P0 | Node/npm available in workspace below declared contract | Full install/build cannot be validated here | Run with Node >=24.15.0 and npm >=11 | Yes |
| GP-003 | P0 | MongoDB transaction topology not verified | Writes fail closed if transactions unsupported | Provision transaction-capable test Mongo; execute integration suite | Yes |
| GP-004 | P0 | Consent integration contract not yet exercised against DB | Beneficiary enrolment depends on actual active consent | Test grant/withdraw/expiry/tenant mismatch and exact recipient/category | Yes |
| GP-005 | P0 | No external approval verification | No official programme activation | Obtain current source documents and owner-verified authority evidence | Yes |
| GP-006 | P1 | Full policy version history/supersession not implemented | Cannot model multiple policy epochs per programme yet | Add immutable policy-version collection or governed append-only snapshots | Yes before multi-version rollout |
| GP-007 | P1 | Geographic master data not integrated | Parish/district code accuracy is not authoritative | Source and version approved official boundaries/codes | Yes before geographic production reporting |
| GP-008 | P1 | Household/enterprise/member relations are references only | Incomplete eligibility and duplicate identity prevention | Map existing member/group/household aggregates and enforce references | Yes before pilot |
| GP-009 | P1 | Eligibility engine not implemented | No automated eligibility decisions | Policy-sourced rule engine with versioned evidence and human review | Yes before lending decisions |
| GP-010 | P1 | Funding accounts and source restrictions absent | Cross-programme fund segregation not proven | Account mapping, fund source registry, finance maker-checker and reconciliation contracts | Yes before any funds |
| GP-011 | P1 | No payment/ledger integration | No verified disbursement or repayment workflow | Integrate only canonical payment/ledger services after approval | Yes before financial operations |
| GP-012 | P1 | PRF and seven PDM pillar workflow breadth incomplete | Not complete PDM programme management | Implement pillar-specific records, permissions, reporting and tests | Yes before PDM E2E claim |
| GP-013 | P1 | Emyooga association/SACCO governance incomplete | Cannot certify association/SACCO lifecycle | Implement bylaws, committees, meetings, member savings/loans with policy configuration | Yes before Emyooga E2E claim |
| GP-014 | P1 | No approved PDMIS/PBMIS/MSC integrations | No official data exchange | Secure system-owner interface contracts and UAT | Yes for external integration claims |
| GP-015 | P1 | No real Mongo/Redis/Browser E2E evidence | Integration readiness unproven | Execute full test plan in matching CI and staging | Yes |
| GP-016 | P2 | Offline/field workflows not attached to programme entities | Field use not end-to-end | Map canonical offline outbox and server sync contracts | Yes before offline pilot |
| GP-017 | P2 | Programme reports/exports not implemented | No official programme reporting pack | Build role-scoped reports with data lineage and export approval | Yes before partner reporting |
| GP-018 | P2 | No data-protection impact assessment | Sensitive beneficiary workflows need governance | Complete DPIA, retention/legal basis and data-sharing review | Yes before live personal data |
