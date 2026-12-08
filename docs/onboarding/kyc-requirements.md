# Identity, KYC and AML Evidence Requirements

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Status:** Operational guidance; not a legal opinion, licence, compliance certification or universal identity checklist.

## 1. Purpose and authority

This document describes how TITech should support institution-led identity and due-diligence workflows. It does not determine which KYC, customer-due-diligence, enhanced-due-diligence, sanctions-screening or AML obligations apply to a particular institution, scheme, payment flow or insurance product.

The institution or regulated partner that owns the relevant customer relationship must identify and approve the applicable requirements with its legal/compliance function. A regulated provider remains responsible for the decisions assigned to it by law and contract. TITech supplies workflow, evidence, consent, access-control and audit infrastructure; implementing these controls does not itself make TITech a licensed financial institution, insurer, pension administrator or AML reporting entity.

## 2. Responsibility and scope

Before collecting identity data, record:

- the legal entity acting as data controller or processor for the purpose;
- the institution responsible for customer acceptance and ongoing due diligence;
- the product, programme, territory and transaction channel in scope;
- the documented purpose and applicable lawful basis;
- the policy owner, reviewer roles and escalation route;
- the approved evidence types, verification method, retention period and access rules;
- whether a partner or external provider is authorized to receive the data.

Do not apply one blanket KYC checklist to all TITech tenants or programmes. Requirements must be versioned and scoped to the responsible institution and approved product.

## 3. Inclusive identity evidence

The workflow must be capable of representing identity evidence that an approved programme accepts, including (where applicable) national identity documents, refugee identity documents, asylum-seeker documentation, passports and other specifically approved documents.

A participant's refugee status, nationality, language, displacement history or lack of a national identity card must not by itself be treated as proof of risk, programme ineligibility or grounds for automatic rejection. Identity verification, programme eligibility, financial capability, insurance eligibility and sanctions decisions are separate decisions and must have separate policy, evidence and access controls.

The responsible institution must approve the actual documents and verification sources it accepts. TITech must not imply that every document category is accepted by every institution or that an uploaded document is independently authenticated merely because it is stored in the platform.

## 4. Minimum controlled workflow

1. Authenticate the actor through the existing TITech authentication and session architecture.
2. Resolve the institution/tenant and verify the actor's server-side permission for the stated action and scope.
3. Identify the approved purpose and notice version before collecting personal data.
4. Collect only fields and documents needed for that purpose.
5. Submit documents through the private evidence-storage workflow. The upload must pass configured file validation, malware scanning and encryption controls before it is made available to reviewers.
6. Store an opaque document reference and metadata; never expose private storage paths or document contents in ordinary logs.
7. Keep a submission in a pending/unverified state until an authorized, appropriately independent reviewer completes the required verification and records the source, decision, date and reason.
8. Record information requests, correction, appeal, withdrawal and revocation events through the governed workflow. Do not mutate status directly in the database to bypass approval or audit controls.
9. Restrict downstream sharing to the approved recipient, purpose and data categories, then record the transfer and audit evidence.

A submitted profile, uploaded licence, uploaded identity document, consent record or successful API response is not, on its own, proof of legal identity, authority, eligibility, coverage or regulated approval.

## 5. AML and ongoing monitoring

Transaction monitoring thresholds, prohibited-party rules, escalation timelines, enhanced review triggers and reporting responsibilities must come from the policy owner responsible for the relevant institution and jurisdiction. Do not invent or hard-code generic financial thresholds in this document.

Where a monitoring rule is implemented, it must be versioned, explainable, authorized, tenant-scoped and auditable. Alerts are investigation signals, not automated findings of criminality. Preserve maker-checker controls for restricted decisions and maintain a documented escalation and record-retention process.

## 6. Privacy, security and retention

- Apply purpose limitation and data minimization.
- Enforce institution/tenant scope and object-level authorization server-side.
- Keep authentication tokens out of browser localStorage and sessionStorage.
- Use private encrypted document storage with malware scanning; fail closed when required controls are unavailable.
- Record access, export, disclosure, verification and status changes in the canonical audit system.
- Do not place identity-document contents, full identifiers, credentials or secrets in logs, analytics, support tickets or unprotected exports.
- Define retention, correction, access, deletion/restriction and legal-hold handling with the responsible institution and applicable policy.
- Review role access periodically and revoke sessions/access when authorization ends.

## 7. Required acceptance evidence

Before a pilot uses identity workflows, retain evidence for:

- approved institution policy and responsibility matrix;
- approved notice, purpose and lawful-basis/consent approach;
- accepted identity-document types and verification sources;
- private storage, encryption and malware scanner readiness;
- reviewer authorization, separation of duties and audit traceability;
- cross-tenant access denial and private-document access tests;
- retention and incident procedures;
- human review of participant-facing language and accessibility.

## 8. Canonical references

- `docs/06-security-compliance/KYC_AML.md`
- `docs/REFUGEE_INCLUSIVE_INSURANCE_RUNBOOK.md`
- `docs/REFUGEE_INCLUSIVE_INSURANCE_SECURITY_AND_PRIVACY.md`
- `docs/regulatory/consent-and-data-sharing-model.md`
- `docs/regulatory/pilot-regulatory-control-checklist.md`
- `docs/evidence/sacco-vsla-onboarding/ONBOARDING_WORKFLOW.md`

**Release boundary:** do not activate restricted identity, insurance, payment or data-sharing capabilities until the responsible institution and required external partners have provided the applicable approvals and the platform's production approval gate is satisfied.
