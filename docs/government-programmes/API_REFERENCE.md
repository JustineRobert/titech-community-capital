# API Reference — Initial Contract

Base path: `/api/v1/government-programmes`. All endpoints require canonical authentication and tenant authorization, and each also applies an action-level permission. Backend capability flag: `TITECH_GOVERNMENT_PROGRAMMES_ENABLED=true` (disabled by default).

| Method | Path | Permission | Meaning |
|---|---|---|---|
| GET | `/catalogue` | `programmes:read` | Static PDM/Emyooga reference catalogue |
| GET | `/summary` | `programmes:read` | Tenant-scoped persisted counts; unavailable values remain absent |
| GET | `/` | `programmes:read` | List configured programmes |
| POST | `/` | `programmes:manage` | Create a non-active programme draft |
| POST | `/:programmeCode/policy-review` | `programmes:policy:review` | Internal policy source attestation/rejection |
| POST | `/:programmeCode/activate` | `programmes:activate` plus external gate | Record activation only behind external approval gate |
| GET/POST | `/:programmeCode/organisations` | read/create | List/create organisation drafts |
| POST | `/organisations/:organisationId/submit` | `programmes:organisation:submit` | Submit for review |
| POST | `/organisations/:organisationId/review` | `programmes:organisation:review` | Verify/reject with separation of duties |
| GET/POST | `/:programmeCode/beneficiaries` | read/create | List/create pending member reference |
| POST | `/beneficiaries/:beneficiaryId/review` | `programmes:beneficiary:review` | Verify/reject |
| GET/POST | `/:programmeCode/applications` | read/create | List/create PRF or seed-capital drafts |
| POST | `/applications/:applicationId/submit` | `programmes:application:submit` | Submit after verified applicant/organisation checks |
| POST | `/applications/:applicationId/review` | `programmes:application:review` | Approve awaiting funding or reject |
| POST | `/applications/:applicationId/funding-request` | `programmes:application:funding-request` | Store a funding request reference only |

Request/response errors carry request and correlation IDs. Responses do not imply external programme approval or financial finality. `VITE_GOVERNMENT_PROGRAMMES_ENABLED=true` only exposes the authenticated UI; the backend remains authoritative.
