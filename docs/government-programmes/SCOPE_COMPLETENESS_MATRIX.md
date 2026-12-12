# Scope Completeness Matrix

Status meanings: `SOURCE IMPLEMENTED` = code exists; `UNIT VERIFIED` = executed unit tests pass; `INTEGRATION VERIFIED` = real services/database exercised; `BROWSER E2E VERIFIED` = full user workflow executed; `EXTERNAL BLOCKED` = depends on a third party/authority.

| Capability | Current status | Evidence / limitation |
|---|---|---|
| PDM and Emyooga programme draft registry | SOURCE IMPLEMENTED | Strict Mongoose model and tenant-scoped service |
| PDM seven-pillar reference catalogue | SOURCE IMPLEMENTED | Reference data only; no operational pillar workflows |
| Emyooga 18-category seed catalogue | SOURCE IMPLEMENTED | Derived from user-supplied 2023-guideline brief; requires current policy review |
| Versioned policy reference on a programme and application | SOURCE IMPLEMENTED | Policy source is recorded and internally attested; no government approval inferred |
| Policy source review separation of duties | SOURCE IMPLEMENTED | Reviewer must differ from creator; service-level test not yet database-tested |
| Programme activation | EXTERNAL BLOCKED | Backend gate and external evidence reference; authority authenticity not independently verified |
| Organisation/SACCO/association/group drafts and review | SOURCE IMPLEMENTED | PDM/Emyooga types supported; registration integrations absent |
| Beneficiary reference and consent check | SOURCE IMPLEMENTED | Existing consent service checks exact member, purpose, recipient and category |
| Household and beneficiary master data | PARTIAL | References only; no household aggregate or full member lifecycle |
| PRF application and independent review | SOURCE IMPLEMENTED | Draft/submit/review/funding-request-reference only |
| Emyooga seed-capital request and review | SOURCE IMPLEMENTED | Request tracking only; no allocation or disbursement |
| Financial account mappings and fund source segregation | NOT IMPLEMENTED | Required before any finance integration |
| Canonical ledger/payment/reconciliation integration | INTENTIONALLY DISABLED | This module does not post or initiate financial operations |
| PDM seven-pillar workflows | PARTIAL | Catalogue only; pillar-specific case management not delivered |
| Emyooga association/SACCO governance, shares, savings, loans | NOT IMPLEMENTED | Requires further domain workflows and legal/policy mapping |
| PDMIS/PBMIS interoperability | EXTERNAL BLOCKED | No approved interface contract supplied |
| Offline field operation | NOT IMPLEMENTED BY THIS MODULE | Reuse existing offline infrastructure only after contract mapping |
| Refugee/host-community programme-specific eligibility | NOT IMPLEMENTED | Institution-led lawful partner onboarding required |
| Insurer workflows | OUT OF SCOPE | No insurer is authorised by this module |
| Unit tests | UNIT VERIFIED | 11/11 programme policy tests passed in the supplied workspace; 14/14 source-contract checks passed |
| MongoDB integration tests | BLOCKED | No matched runtime/dependencies or transaction-capable test Mongo provided |
| Browser E2E | BLOCKED | No frontend dependencies/browser runner supplied in runtime |
| Render deployment | NOT VERIFIED | No Render access or deployment log in source snapshot |
| Production approval | NOT APPROVED | `productionApproved=false`; feature flags default false |
