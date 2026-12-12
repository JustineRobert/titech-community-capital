# PDM Implementation Specification

## Initial source-backed coverage

The catalogue exposes the seven pillars named in the supplied brief:

1. Agricultural Value Chain Development.
2. Infrastructure and Economic Services.
3. Financial Inclusion.
4. Social Services.
5. Community Mobilisation and Mindset Change.
6. Parish-Based Management Information.
7. Governance and Administration.

The first source release adds PDM programme configuration, organisation types (PDM SACCO, enterprise group, community group, cooperative), individual beneficiary references, PRF financing request drafts, independent review and funding-request reference tracking.

## Not yet implemented

The pillar catalogue is not the same as seven complete workflows. Farmer/farm records, inputs, harvest/bulking/offtake, project budgets and milestones, service referrals, training campaigns, parish statistics, committee minutes/resolutions, detailed SACCO member finance, arrears and impact/M&E remain implementation work.

## Policy controls

No household eligibility threshold, group-size rule, PRF amount ceiling, fee, interest rate, collateral requirement or repayment rule is hard-coded. The administrator must capture an official reference/version/effective date and secure document reference. A separate reviewer attests that source, issuer and effective date were checked. That local attestation is not government approval.

## Government-system boundary

PDMIS/PBMIS is not cloned or impersonated. Use official approved interfaces only when documented. Until then, controlled import/export and human reconciliation require separate specification and authorization.
