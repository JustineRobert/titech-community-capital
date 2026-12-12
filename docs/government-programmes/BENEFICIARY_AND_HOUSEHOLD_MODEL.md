# Beneficiary and Household Model

The programme beneficiary aggregate stores a tenant-scoped reference to an existing TITech subject, beneficiary type, occupational category, district/parish codes, consent record reference, evidence reference, verification state and versioned review history. It avoids duplicating National ID, bank details or other unnecessary sensitive personal information.

Before beneficiary capture, the service calls the canonical consent service and requires an active consent belonging to the same tenant, with:

- `subjectType=MEMBER`;
- `subjectId` exactly matching the TITech subject reference;
- `purpose=GOVERNMENT_PROGRAMME_PARTICIPATION`;
- `recipient=TITech Community Capital`;
- data category `PROGRAMME_PARTICIPATION`.

Consent expiry, withdrawal, mismatch or missing evidence causes fail-closed rejection. Consent reference text alone is not sufficient.

The present module does not yet provide household/household-member aggregate management or cross-programme identity resolution. It does not infer refugee status, disability, political affiliation or other sensitive attributes. A separate data-protection impact assessment and approved lawful basis are required before live beneficiary data is loaded.
