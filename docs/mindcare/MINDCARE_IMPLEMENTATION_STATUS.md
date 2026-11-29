# TITech MindCare — implementation status and activation boundary

**Parent product:** TITech Community Capital  
**Organization:** TITECH CAPITAL - SMC LTD  
**Official platform tagline:** Community Finance. Stronger Together.  
**Financial operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Assessment date:** 29 November 2026

## What was added in this repository increment

1. Public discovery route: `/mindcare`, mounted through the existing React Router and public-site layout.
2. Product discovery catalogue record: MindCare is discoverable through the existing public service menu. No second navigation system was introduced.
3. A responsive informational page using the shared circular TITech logo, canonical company contact source and semantic light/dark theme tokens.
4. Explicit operating boundaries: this page does not take a patient intake, clinical record, diagnosis, appointment, referral, telehealth or emergency request. It tells visitors not to share health information through generic contact channels and does not publish unverified emergency contacts.
5. A backend fail-closed capability policy with independent switches/evidence requirements for wellness content review, community moderation, practitioner verification, appointment operations, clinical/facility authorization, telehealth approval, crisis protocol/staff coverage, and minor safeguarding.
6. Native automated tests for capability gating, public route discovery, non-collection of health data, brand token use and disabled-by-default environment configuration.

## What is deliberately not implemented or enabled

There is no MindCare clinical database, clinical API, patient intake endpoint, screening instrument, clinical record, practitioner portal, facility portal, appointment booking, telehealth provider, crisis responder connection, emergency directory, or care-plan workflow in this increment. The feature-flag policy is a tested fail-closed policy contract; it does not claim that those absent services already exist or that external approvals have been obtained.

The public page is service discovery information only. It does not claim that wellness materials have received clinical review. The wellness feature flag additionally requires `MINDCARE_WELLNESS_CONTENT_REVIEWED=true`, as well as global and wellness enablement. No production environment should set these values until the relevant content and operating model have been reviewed and approved.

## Feature gates

All flags in `backend/.env.example` default to `false`. The policy additionally requires independent evidence flags before higher-risk functionality can resolve to enabled:

| Capability | Additional activation evidence |
|---|---|
| Wellness | Content review |
| Community support | Moderation operations verified |
| Provider directory | Credential-verification process approved |
| Appointments | Verified practitioner directory and appointment operations |
| Clinical | Clinical approval and facility authorization |
| Telehealth | Clinical and appointment gates plus telehealth regulatory approval |
| Crisis escalation | Approved protocol, verified operations and actual human response coverage |
| Under-18 access | Legal review and safeguarding approval |
| Production | Always `false` in the resolver; must be established outside this source-level policy by independent release governance |

An unset, malformed, or non-exact `true` value fails closed. `assertMindCareFeatureEnabled` returns a stable 503 policy error for unavailable capabilities.

## Safety and data separation

MindCare must remain a separate healthcare data domain when substantive functionality is developed. No health data is stored by this informational page. Future clinical APIs must not expose clinical data to institution, savings-group, employer, insurer, general platform support or financial-risk roles by default. A shared TITech login must not imply shared clinical permissions. Clinical and financial datasets must not be linked for underwriting, loan eligibility, savings-group access, credit scoring or collections.

## Next implementation gates

1. Obtain Uganda-specific legal and regulatory review for each proposed service and practitioner/facility cadre.
2. Complete a privacy impact assessment and define data controller/processor roles, lawful bases, cross-border transfers, retention and rights workflows.
3. Engage and independently verify licensed facilities and appropriately authorized professionals; confirm professional scope and expiry monitoring.
4. Approve and clinically review wellness content and the local-language translations.
5. Establish real staffed crisis escalation, verified local referral directory, operating hours and tested failure procedures before any crisis feature is activated.
6. Define clinical-domain storage, key management, access grants, immutable audit and health/finance isolation before collecting any patient information.
7. Conduct independent security assessment, database/Redis integration tests, real browser E2E and backup/restore tests.
8. Obtain formal pilot acceptance and release authorization. Keep `MINDCARE_PRODUCTION_APPROVED=false` until all applicable gates are independently evidenced.

## Current verification

- MindCare policy and discovery tests: 10 tests, pass (see dated execution logs).
- Navigation route and catalogue tests: pass in the combined route contract run.
- Repository syntax gate: pass after the increment.
- Browser rendering, full Vite build, authenticated workflows, MongoDB/Redis integration, provider operations and regulatory approval: not verified in this execution environment.

**Release conclusion:** MindCare discovery and safe fail-closed policy foundations are implemented. MindCare is not a licensed clinical service and is not production-approved.
