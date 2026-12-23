# Current capability and maturity matrix

| Area | Source-found status | What this execution verified | Remaining proof / boundary |
|---|---|---|---|
| Brand and organization profile | Canonical profile and contact exports present | Organization and contact gates pass; official theme audit passes | Owner-supplied certificate/contact values are not registry-authenticated here |
| Official theme | 9-colour palette, shared tokens, light/dark runtime | 97 non-brand CSS files scanned; 17 dashboard/panel/focus theme contracts pass | Browser visual, keyboard, contrast and responsive review not run |
| Language selector | One provider/selector; Navbar desktop/mobile and login/register mounts | 790/790 resource keys in en/sw/fr/ar; 44/44 focused locale/operating-journey tests | 2,370 non-English target entries lack approvals; Arabic RTL visual acceptance and browser E2E missing |
| Ugandan languages | 13 locale catalogue entries | Catalogue tests pass; entries are metadata-only and non-selectable | Translations/resources, qualified review and selectability remain off |
| Institutional onboarding | Inclusive onboarding page, public institution inquiry and group foundations | 34/34 inclusive onboarding tests; 6/6 SACCO/VSLA onboarding contracts | Full KYB, registry verification, reviewer decisions and transactional tenant provisioning not DB/browser-proven |
| SACCO/VSLA/Chama/ROSCA/cooperative | Canonical group model supports shared group types and policy | Canonical type set, tenant/membership visibility and missing-account failure contracts pass | Five separate lifecycles, role-governance, cycle rules, new-member invitation and reporting are not proven end-to-end |
| Member KYC/consent | Existing identity/consent foundations are present elsewhere in platform | Contract/source tests only | No end-to-end new-recipient identity-verification and consent journey in DB/browser |
| USSD | Provider-neutral callback boundary mounted exactly once; adapter/service injection required | USSD source gate passes; 10/10 provider/menu contract tests | No active provider adapter, configured provider allowlist, wired channel service, durable Redis sessions or provider UAT verified |
| Offline | IndexedDB outbox, device identity/signature and backend sync foundations | 10/10 outbox-owner tests; offline route contracts checked in inclusive tests | Mongo-backed sync, real browser IndexedDB/service-worker E2E, multi-device conflict/replay and encryption-at-rest acceptance not proven |
| MindCare | Informational discovery page and fail-closed policy contract | 10/10 MindCare tests | No clinical intake, case records, appointments, care plans, clinical provider or crisis service proven; not a licensed service |
| UbuntuFloat | Tenant-aware agent/profile/position foundation and capability registry | 13/13 focused tests | Provider agent IDs, verified float data, credit decisions, disbursement, collection and live transfer are disabled |
| MTN/Airtel/M-Pesa/banks | Existing platform provider architecture and payment modules; no channel-specific evidence for all requested operations | Static financial controls pass | No provider-specific USSD/agent UAT, settlement statements, merchant credentials or production authorizations proven |
| MindCare/UbuntuFloat financing | Domain/rules foundations only | Static/feature contract checks | No confirmed lender agreement, authorized offer, credit policy, disbursement or repayment lifecycle |
| TITechChat | Existing authenticated chat source and visibility integration | 17 source checks pass | Redis Socket.IO adapter and authenticated two-user Playwright E2E remain blocked |
| Financial golden path | Canonical financial sources exist | 12-file financial static gate passes; source-level missing-account guard passes | No Mongo replica-set + provider sandbox contribution→settlement→ledger→reconciliation test executed |
| Production deployment | Vercel/Render contracts present | Static Render/Vercel contract gate passes | Live deployed SHAs, dashboards, health/readiness, environment, MongoDB and Redis remain unverified |

Classification is intentionally evidence-based. A route, page, unit test or feature-flag contract does not prove an operational customer journey.
