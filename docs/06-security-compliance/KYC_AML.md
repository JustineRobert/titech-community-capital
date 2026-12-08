# KYC, Customer Due Diligence and AML Control Framework

**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Status:** Control framework and implementation guidance — not a compliance certification, legal opinion or statement that TITech is a licensed financial institution.

## 1. Regulatory and institutional responsibility

KYC, customer due diligence, enhanced due diligence, sanctions screening, transaction monitoring, reporting and record-retention requirements depend on the responsible legal entity, product, jurisdiction, partner arrangement and activity. The institution or regulated provider that owns the relevant customer relationship must determine the applicable obligations with its qualified legal/compliance function and approve the procedures used in its programme.

TITech provides technology for scoped identity evidence, consent, workflow, authorization and audit. The presence of a form, profile, uploaded document, rule or dashboard does not establish regulatory approval, customer verification, institutional licence, insurer authority or permission to undertake a regulated activity.

## 2. Identity evidence and inclusive access

Do not require one universal document type for every programme. The responsible institution must approve the identity document categories and verification sources for its activity. Where programme policy allows, evidence may include national identity documents, refugee identity documents, asylum-seeker documentation, passports or other specifically approved records.

A person's refugee status, nationality, language, displacement history or lack of a national identity card must not alone be used as an adverse risk signal or automatic rejection rule. Identity verification, programme eligibility, financial capability, insurance eligibility and sanctions decisions are distinct assessments with separate evidence and access controls.

## 3. Controlled verification lifecycle

1. Authenticate the actor using TITech's existing JWT/session and HttpOnly refresh-cookie architecture.
2. Resolve the canonical institution/tenant and enforce action-level and object-level authorization on the backend.
3. Record the purpose, notice version, responsible institution and applicable lawful basis before collecting personal information.
4. Collect only the information and evidence necessary for the approved purpose.
5. Store documents through the private encrypted evidence workflow with file validation and malware screening. Fail closed when required storage or scanner controls are unavailable.
6. Keep new submissions pending/unverified until a separately authorized reviewer records a decision, verification source, reason and timestamp.
7. Preserve correction, additional-information request, appeal, rejection, suspension and withdrawal history through the governed service and audit trail.
8. Restrict exports and partner disclosures to approved recipients, fields and purposes; record the decision and resulting transfer.

Never mark a person or institution verified solely because a record exists, a file was uploaded, an API returned success or a user changed a client-side status.

## 4. AML monitoring and escalation

Thresholds, risk factors, screening sources, escalation routes, reporting duties and retention periods must be specified by the responsible institution's approved policy. Do not invent generic monetary thresholds or treat a test rule as a legal reporting requirement.

Monitoring alerts are investigation signals, not findings of wrongdoing. A material decision must be attributable to an authorized actor and supported by evidence. Restricted actions require separation of duties and maker-checker approval where the institution's policy requires it.

## 5. Privacy, security and audit controls

- Enforce tenant isolation and object-level authorization on every relevant API and export.
- Keep authentication tokens out of browser localStorage and sessionStorage.
- Apply encryption, private storage, malware scanning and least-privilege document access.
- Do not log credentials, OTPs, full identity numbers, document contents or secret values.
- Record identity review, consent, access, export, disclosure, correction and revocation events in the canonical audit system.
- Define data correction, retention, legal hold, deletion/restriction and incident response with the responsible institution.
- Review access periodically and revoke sessions and privileges when authorization ends.

## 6. Minimum evidence before activation

A programme owner must retain the approved responsibility matrix, identity policy, purpose/lawful-basis and notice records, accepted document types, verification source list, data-sharing agreement, role matrix, retention plan, private-document security evidence, audit tests, cross-tenant denial tests, complaint/escalation process and required independent approvals.

## 7. Canonical implementation references

- `docs/onboarding/kyc-requirements.md`
- `docs/REFUGEE_INCLUSIVE_INSURANCE_RUNBOOK.md`
- `docs/REFUGEE_INCLUSIVE_INSURANCE_SECURITY_AND_PRIVACY.md`
- `docs/regulatory/consent-and-data-sharing-model.md`
- `docs/regulatory/pilot-regulatory-control-checklist.md`
- `backend/tests/unit/inclusive-onboarding/`

The detailed programme-specific evidence and limitations in those sources take precedence over generic examples. Keep capabilities disabled until the required controls and approvals are independently verified.
