# TITech platform progress and capability matrix — 23 December 2026

This matrix separates code foundations and static/contract evidence from persistent end-to-end operation. A passing policy test or visible route is not proof that an end-user lifecycle is complete.

| Domain | Evidence found/rechecked | Current truthful status | Outstanding proof / controls |
|---|---|---|---|
| Core product identity | Shared profile, contact sources, company gates, official theme | Source identity and contacts pass; active tagline is correct | External registry authentication of ERN/certificate not performed |
| Authentication/session | Existing JWT access and HttpOnly refresh-cookie architecture; refresh synchronization | Preserved in reviewed source; no new auth authority added | Full browser refresh/session rotation and revocation E2E not executed |
| Tenant and RBAC | Existing canonical tenant resolver/action permissions; RBAC static gate passes | Source-level authorization contracts present | Database-backed cross-tenant adversarial E2E not run |
| Official theme | 9-colour theme, central tokens, 97 CSS scanned, 17 theme contracts | Static theme audit PASS | Per-dashboard browser visual and accessibility verification remains open |
| Language selector | Single i18n provider/selector; `en`, `sw`, `fr`, `ar` | Structural parity 790/790 keys each; 41 validation checks pass | `sw`, `fr`, `ar` human/legal/domain review pending; Arabic RTL visual E2E not run; local catalogue entries not selectable |
| Institution onboarding | Inclusive partner-led onboarding, public institutional discovery and application/lead foundations | Source UI/policy contracts exist | Full KYB/document verification, authorized approval, transactional tenant provisioning and admin invitation not DB/browser-proven |
| Refugee and host-community inclusion | Consent/partner-led inclusion paths and privacy tests present | Technical workflow foundations only | Verified partner due diligence, field UAT, data-sharing arrangements and partner approval outstanding |
| Insurer workflows | Inclusive insurance/insurer source and test foundations referenced by repository inventory | Discovery/workflow foundation only | Insurer appointment, underwriting/distribution authority, policy issuance, premium collection and regulatory approvals not proven |
| SACCO/VSLA/Chama/ROSCA/cooperative | Canonical group type model/policy and registration privacy contracts; SACCO/VSLA contract tests pass | Shared group foundations present | Five type-specific governance, cycle/rotation, membership, accounting, financial reporting and closure lifecycles not E2E-proven |
| Member onboarding/KYC/consent | Existing identity and consent authorities | Partial foundations | New-recipient invite, identity verification, consent withdrawal and tenant-scoped activation not proven end-to-end |
| Financial core | Existing payment orchestration, financial transaction, ledger, reconciliation and audit authorities; 12-file financial static gate passes | Source/static controls PASS; missing account mapping remains fail-closed | No provider-settled contribution→ledger→reconciliation golden path executed with MongoDB and external provider evidence |
| MTN/Airtel/M-Pesa/banks | Provider-neutral integration foundations and payment services | Configuration/source boundaries only | Country-specific credentials, contracts, sandbox/UAT, authenticated callbacks and settlement statements absent/unverified |
| USSD | Provider-neutral callback route, adapter contract and fail-closed flags; USSD gate passes | Callback contract present; live provider not active | No configured shortcode/provider UAT, durable Redis session recovery or production callback proof |
| Offline | IndexedDB outbox/device identity/signature and authenticated backend sync foundations; owner-bound tests pass | Source/contract foundation | Browser/service-worker restart, Mongo-backed batch sync, device revocation, 2-device concurrency/conflict/replay tests not executed |
| MindCare | Public discovery page and fail-closed feature policy; targeted tests pass | Information/policy/discovery only | No participant clinical intake, case file, care plan, appointment, licensed provider network, clinical or crisis service proven |
| UbuntuFloat | Tenant-aware agent/profile/position foundations and capability registry; targeted tests pass | Agent and observation foundation only | Provider agent-ID verification, provider-confirmed float, authorized lending, transfers, disbursement, repayments and settlement disabled/unproven |
| TITechChat | Authenticated Chat source and readiness contracts | Incomplete / not production verified | Redis Socket.IO adapter and authenticated two-user Playwright E2E outstanding |
| Dashboards and Platform Home | Canonical navigation registry/routes and dashboard inventory | Source route/menu/visibility contracts exist | Full role-by-role data-backed browser E2E for each active dashboard not run |
| PDM / Emyooga | Programme discovery and existing workflow foundations | Partial source implementation | Full programme pillars, authorized disbursement, expenditure verification and government integrations not proven |
| EduFinance / Payroll | Pages, workflow/contract tests and provider matrices | Source-level/limited workflows | Full school/employer/beneficiary/provider settlement/accounting cycles not proven |
| Production deployment | Vercel and Render configuration/contracts in repository | Static deployment contract passes | Current deployed SHAs, environment configuration, live health/readiness, DB and Redis status not verified |

## Critical financial rule

Every financial operation remains tied to the canonical financial authority. Provider acceptance is not settlement; an ambiguous timeout remains `UNKNOWN`; no disconnected/offline process can finalize a balance, settlement, journal or receipt. Where group account mapping is absent, preserve `GROUP_FINANCIAL_ACCOUNT_NOT_CONFIGURED`. SaaS subscription billing remains separate from member/group balances.

## Production boundary

All features that require an external provider, institution, lender, insurer, healthcare partner or regulator remain disabled until their specific authorization and operational evidence is recorded. Keep `productionApproved=false`.
