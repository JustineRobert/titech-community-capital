# TITech platform — source-grounded implementation status

This assessment distinguishes source presence, mounted integration, executed tests and external evidence. It is not a statement of production readiness.

## Identity, branding and dashboards

| Capability | Source evidence | Current status | Verified boundary |
|---|---|---|---|
| Product/organization identity | `frontend/src/branding/brand.js`; `branding/TITECH_ORGANIZATION_PROFILE.json`; `branding/BRAND_MANIFEST.json` | PRESENT_AND_CONFIGURED | Organization audit passes. The supplied certificate and postal address are not independently authenticated. |
| Official colour system | `branding/TITECH_OFFICIAL_THEME.json`; `frontend/src/branding/official-theme.css`; `frontend/src/branding/themeTokens.js` | PRESENT_AND_STATICALLY_VERIFIED | All nine official colours, light/dark themes, central tokens and 83 non-brand CSS files pass the theme audit. Browser visual regression remains untested. |
| Footer contacts | `frontend/src/components/Footer.jsx` uses the canonical organization contract | PRESENT_AND_CONFIGURED | Email, primary telephone, WhatsApp and postal correspondence are resolved from the canonical profile. |
| Global dashboard styling | `frontend/src/branding/dashboard-theme.css` and theme CSS/token layer | PRESENT_AND_STATICALLY_VERIFIED | Source/theme contracts pass. No real browser screenshot inspection was possible. |

The active app/runtime source under `frontend/src`, `backend` and `mobile` contains no active `BUILD LESS. PROVE MORE.` tagline occurrence. The old phrase is retained only in dated historical material where it records the previous brand state. The active text is spelled **Together**, not the misspelling “Togetther”.

## SaaS billing

| Capability | Source evidence | Current status | Gap / guardrail |
|---|---|---|---|
| Billing dashboards | `frontend/src/pages/billing/BillingDashboardPage.jsx`; `frontend/src/routes/AppRoutes.jsx` | IMPLEMENTED — READ-ONLY VIEWS | Platform, institution and finance pages are role-guarded and routed. Browser visual/functional E2E is unverified. |
| Billing read API | `backend/commercial/api/billingRead.routes.js`; `backend/commercial/services/billing/billingReadModel.service.js`; mounted in `backend/routes/index.js` | IMPLEMENTED — NINE GET ROUTES | Uses canonical auth/RBAC and JWT-derived tenant context. No write endpoints are introduced. |
| Billing read model | Existing subscriptions, invoices and billing payments collections | UNIT-VERIFIED ONLY | Pagination, allowlisted projections, currency grouping and exception/ageing views are available. No live Mongo execution here. |
| Plan/pricing, subscription and entitlement lifecycle | `backend/commercial/models/`, `services/saas/` | INCOMPLETE | 22 plan/subscription/invoice/revenue repository/model/service files in `backend/commercial` are zero bytes in this archive. Do not enable entitlement mutations or invent prices. |
| Invoice issuance/PDF/receipts | Commercial service placeholders and read-only invoice projections | NOT IMPLEMENTED / NOT VERIFIED | No invoice write lifecycle, PDF generation or settled-payment receipt proof. |
| Payment initiation/provider verification/settlement | Existing partial payment service and canonical financial adapter boundary | INCOMPLETE / NOT VERIFIED | No enabled SaaS collection, signed webhook/settlement integration or provider proof. |
| Allocation, credit notes, refunds and reconciliation | Commercial/financial modules and documentation | NOT VERIFIED | No complete billing allocation/reversal/reconciliation write workflow. |
| Revenue metrics | Billing read model | PARTIAL | Currency-specific invoice values are shown; MRR, ARR, recognized revenue and settled cash correctly remain unavailable until authoritative inputs and policy exist. |

The SaaS billing domain remains separate from SACCO savings, member contributions, loans and community transactions. No second ledger or billing mutation path was added in this execution.

## Referral

- Source artifacts exist: `backend/models/Referral.js`, `backend/models/ReferralReward.js`, `backend/services/referral/referral.service.js`, `backend/repositories/referral/referral.repository.js`, `backend/controllers/referralController.js`, `backend/routes/referralRoutes.js`, reward services/jobs and corresponding tests.
- `backend/models/Referral.js` is native ESM, while the existing referral service/repository/controller/router contain CommonJS `require`, `module.exports` or `exports` conventions inside the backend package's ESM scope.
- The canonical `backend/routes/index.js` does not mount the referral router; the frontend protected referral workspace is not registered in `frontend/src/routes/AppRoutes.jsx`.
- No end-to-end attribution-to-qualification-to-approval journey, two-tenant browser evidence or reward settlement proof is present in this execution.

**Status: SOURCE PRESENT · MODULE INTEGRATION BLOCKED · E2E NOT VERIFIED.** Do not mount the legacy files or issue rewards until module-format, authorization, tenant, audit, attribution and canonical financial boundaries are repaired and tested.

## TITechChat

The current gate `scripts/chat-production-gate.mjs` reports all eight readiness checks BLOCKED:

1. Canonical backend Chat API is not mounted.
2. Authenticated member-to-member Chat workspace route is not registered; `/chat-with-titech` is the public guided-chat page.
3. Chat event handlers are not attached to the canonical Socket.IO server.
4. Legacy room joins do not enforce tenant/conversation membership authorization.
5. Redis Socket.IO adapter is absent from the canonical server configuration.
6. Legacy message persistence/query paths do not consistently write and filter by `tenantId`.
7. Legacy Chat services use CommonJS in the backend ESM package.
8. No executed multi-user Playwright evidence exists for delivery, persistence, recovery and tenant isolation.

**Status: UI/MODELS/SERVICES PRESENT · CANONICAL INTEGRATION BLOCKED · MULTI-USER E2E NOT VERIFIED.** The public guided-chat page is not represented as the private member-messaging feature.

## Wider platform and partner scope

The repository contains substantial institution, member, group, savings, loan, payment, inclusive-onboarding, insurance and financial-control modules. This execution did not establish the complete SACCO/VSLA/Chama/cooperative pilot journey against live isolated MongoDB/Redis services, provider sandbox evidence and browser sessions. Refugee and host-community inclusion must remain institution/partner-governed. Any insurance enrolment, underwriting, policy, premium or claim decision must remain with an authorized insurer or intermediary within its verified legal permissions. Source presence is not partner approval or regulatory authorization.

The generated enterprise master gate reports `PILOT_HARDENED_WITH_EXTERNAL_GATES_OPEN`, `productionApproved: false`, and 23 unresolved blocking readiness rows. See `gate-reports/titech-enterprise-master-gate.json`.
