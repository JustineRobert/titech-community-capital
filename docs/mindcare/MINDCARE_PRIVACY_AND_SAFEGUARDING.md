# MindCare privacy, clinical governance and safeguarding boundary

## Current status

The current public MindCare page is informational. The backend feature flag module is a fail-closed policy contract. It does not itself deliver clinical services, verify a clinician, establish a crisis response network or authorize processing of health data.

## Mandatory controls before collecting health information

- Uganda-specific legal applicability review and documented controller/processor roles.
- Data protection impact assessment, lawful basis, purpose limitation, retention, rights handling and cross-border processing assessment.
- Clinical-domain encryption/key-management design; field-level access; access grants; immutable audit and breach response.
- Verified clinical credentials, facility authorizations, scope-of-practice checks and expiry monitoring.
- Separate clinical, community support and programme administration roles.
- Human-reviewed language and clinical content for all languages used in care pathways.
- Safeguarding policies for minors and vulnerable participants, approved only after legal review.
- Real, staffed crisis escalation, operating-hours coverage, verified referral directory and tested fallback procedures before crisis functionality is enabled.

## Prohibited data flows

Clinical notes, diagnoses, counselling records and care plans must not be visible to ordinary SACCO, lender, UbuntuFloat, employer, insurer or platform-financial roles by default. Clinical attributes must not be used for credit scoring or underwriting. Financial assistance must use minimum necessary payee/invoice/reference data, not medical narratives.

## Feature gating

Each high-risk function requires both the explicit capability flag and its separate evidence flag in `mindcare.featureFlags.js`. No missing evidence should default to enabled. No deployment should set flags until independent governance and operating evidence exists.
