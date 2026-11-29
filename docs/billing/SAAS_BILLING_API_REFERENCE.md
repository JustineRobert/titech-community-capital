# SaaS Billing API Reference — implementation status

## Current API surface

The only verified SaaS billing HTTP surface in this source increment is the pre-existing read-only `/api/v1/billing` GET API. Existing dashboard API contracts remain intact. There are **no new write endpoints** for plan management, subscription mutation, invoice draft/issue, payment initiation, allocation, settlement, refunds, credit notes or collections.

## Domain service interfaces (not HTTP endpoints)

| Service | Methods / responsibility | Guard |
|---|---|---|
| `BillingPlanService` | `createDraft`, `approveAndActivate` | plan-management flag, active DB transaction, authenticated actor, distinct maker/checker |
| `SubscriptionService` | `create`, `transition`, `cancel` | lifecycle flag, authenticated tenant/actor, billing account from server context, active transaction |
| `BillingInvoiceService` | `createDraft`, `issue` | invoice draft / issuance flags, authenticated tenant/actor, active transaction, server source resolver and approved tax snapshot |
| `SaaSBillingService` | `onboardInstitution`, `createInvoiceDraft` façade | lifecycle/draft feature gates and trusted tenant context |
| `BillingRepository` | plan/subscription/entitlement/invoice persistence | injected canonical model registry and existing Mongoose connection |

## Required future route contract

Before exposing any write API, add Express registration through the canonical router, request schemas, auth and permission middleware, tenant/billing-account ownership resolver, idempotency handling, error envelope, audit integration and integration tests. Do not expose the service methods directly to a browser or create a second API application.

## Existing read-only API

Preserve GET-only `/api/v1/billing` routes, established pagination/allowlists, RBAC and server-derived tenant context. Refer to the existing route source and dashboard API client for exact live route shapes; this document does not invent new endpoint paths.
