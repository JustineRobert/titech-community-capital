# Existing billing architecture map — reconciled 29 November 2026

## Existing read-only experience

- Platform Billing Control Centre: `/platform/billing`
- Institution My Billing: `/settings/billing`
- Finance & Collections Operations: `/finance/billing-operations`
- Shared page implementation: `frontend/src/pages/billing/BillingDashboardPage.jsx`
- Existing read-only API: canonical Express `/api/v1/billing` route group
- Existing authentication/tenant/RBAC middleware remains the security boundary.

These three user experiences are role-oriented views over a shared read projection. They remain read-only. No new write endpoint is registered in this increment.

## Existing reusable infrastructure

- Express ESM application and central API route registration.
- JWT-authenticated user and tenant context.
- Existing RBAC policy vocabulary and protected route components.
- Established Mongoose connection and model registry patterns.
- Existing provider/payment orchestration and financial-core adapter boundaries.
- Existing audit/outbox/reconciliation infrastructure.
- Existing Redis namespace and job infrastructure.
- Official circular logo, nine-colour palette, shared semantic tokens and light/dark theme entrypoints.

## Newly populated domain foundation (not yet registered)

- `backend/commercial/models/{billingPlan.model.js,subscription.model.js,entitlement.model.js,invoice.model.js,invoiceItem.model.js}`
- `backend/commercial/repositories/billingRepository.js`
- `backend/commercial/services/saas/{billingPlan.service.js,subscription.service.js,index.js}`
- `backend/commercial/services/billing/{billingDomain.utils.js,billingInvoice.service.js,saasBilling.service.js}`
- `backend/commercial/config/{billingRuntime.js,billingCutover.config.js}`
- canonical repository bridge and separate transaction-revenue support.

These use injected Mongoose models/connection and active transaction sessions; no second database, ledger, payment engine, authentication system or microservice has been added.

## Remaining wiring and external boundaries

The new services are not in the Express composition root; no SaaS billing write route/controllers, billing-account authority, server-side usage/period resolver, approved tax policy resolver, payment allocation, refund, credit-note, collections or SaaS reconciliation write workflow is registered. The existing three dashboards remain read-only. Live payment/provider and billing-ledger operations remain gated and are not claimed.

## Evidence

See `BILLING_IMPLEMENTATION_INVENTORY.md`, `BILLING_GAP_ANALYSIS.md`, `SAAS_BILLING_ARCHITECTURE.md` and `../evidence/2026-11-29-saas-billing-remediation/`.

## Historical pre-read-model map

# Existing billing architecture map

## Established application path

```text
React + Vite
  frontend/src/routes/AppRoutes.jsx
  frontend/src/layouts/AdminLayout.jsx
  frontend/src/services/api.js
        │ protected by existing AuthContext/JWT refresh model
        ▼
Express native-ESM API registry
  backend/routes/index.js
        │ `/api/v1/billing` mounted here
        ▼
Canonical auth and RBAC
  backend/middleware/auth.js
  backend/security/rbacPolicy.js
        │
        ▼
Read-only billing projection (added)
  backend/commercial/api/billingRead.routes.js
  backend/commercial/services/billing/billingReadModel.service.js
        │ existing Mongoose connection / MongoDB collections
        ▼
`titech_subscriptions`
`titech_billing_invoices`
`titech_billing_payments`
`titech_billing_plans` (count only)
```

## Reused components

- Existing `backend/routes/index.js` API router and `/api/v1` namespace.
- Existing `backend/middleware/auth.js` JWT/session authentication, canonical role resolution, `requirePermission`, and `requireAuthenticatedTenant`.
- Existing `backend/security/rbacPolicy.js` permission registry and role mapping.
- Existing Mongoose connection; no new connection or database client was created.
- Existing React Router/ProtectedRoute/ProtectedLayout and `AdminLayout` shell.
- Existing `frontend/src/services/api.js` transport, refresh-token and request correlation behavior.
- Existing `frontend/src/navigation/navigationRegistry.js` for menu discovery.
- Existing `frontend/src/branding/brand.js`, `BrandLogo.jsx`, global theme tokens and circular-logo asset.

## Canonical financial modules discovered but not activated

- `backend/commercial/models/billingPayment.model.js`
- `backend/commercial/services/billing/billingPayment.service.js`
- `backend/commercial/financial/billingFinancialCore.port.js`
- `backend/commercial/financial/titechFinancialCore.adapter.js`
- `backend/commercial/models/FeeRule.js`, `FeeAssessment.js`, `usageRecord.model.js`
- `backend/commercial/services/transactionRevenue/*`

The payment service depends on incomplete repository/invoice functions. The read-only API deliberately does not invoke it. The adapter boundary is not proof of a live posted/settled transaction.

## Existing migration collections

`backend/migrations/20260830_120000_consolidate_titech_saas_billing.js` establishes collection names for the billing plan, subscription, invoice, usage and migration state. `backend/migrations/20260830_130000_add_saas_billing_payment.js` establishes the payment collection `titech_billing_payments`. Migrations describe intended storage; this execution did not connect to a database to verify that they ran.
