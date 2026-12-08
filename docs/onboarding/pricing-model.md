# Institutional Pricing Model — Governance Framework

**Status:** Commercial design framework. No prices, taxes, discounts, service levels or partner fees are approved by this document.

## 1. Purpose

Define a repeatable method for preparing a commercial proposal for TITech Community Capital. The final offer must reflect the institution's agreed scope, verified delivery costs, customer value, support obligations and approved price catalogue.

The exploratory ranges in `docs/commercial/pricing-experiment.md` are hypotheses for market validation, not a public tariff, contractual offer or approved production price list.

## 2. Potential pricing components

A proposal may evaluate these components when relevant:

| Component | Possible basis | Approval required |
|---|---|---|
| Platform subscription | Institution, tenant, branch, group or agreed capacity tier | Approved plan and catalogue |
| Active participant capacity | Explicitly defined active-member band | Usage source and period resolver |
| Transaction/reconciliation usage | Verified event or evidence volume | Metering definition and billing controls |
| Implementation | Discovery, migration, configuration and training effort | Statement of work and delivery estimate |
| Integration | Connector scope, certification, support and partner cost | Authorized technical/partner agreement |
| Support/SLA | Agreed service hours, response and recovery commitments | Operational capability and contract |
| Optional modules | Separately defined capability and support scope | Product, legal and commercial approval |

Do not charge for a metric unless its source, period, tenant scope, calculation, exclusions and dispute process are defined and reproducible.

## 3. Price approval and quoting controls

Before issuing a customer quote:

1. Confirm the legal customer, tenant scope and authorized signatory.
2. Record the products, capacity, modules, implementation tasks and support scope.
3. Establish the approved price catalogue and effective dates.
4. Define all usage meters and obtain source-backed usage data.
5. Obtain an approved tax policy/resolver for the applicable jurisdiction and customer contract; do not invent or silently default a tax rate.
6. Define billing period, invoicing, payment terms, currencies, FX treatment and any partner pass-throughs.
7. Apply discount and exception approvals through maker-checker controls.
8. Record quote version, assumptions, expiry, approver and customer acceptance.

All amounts must use explicit currency and exact minor-unit handling. Missing, stale or unavailable usage data must remain unavailable/unknown; it must not be converted into zero.

## 4. Separation from community financial activity

TITech SaaS subscription billing is a commercial relationship between TITECH CAPITAL - SMC LTD. and the institutional customer. It must remain separate from member savings, contributions, group balances, loan balances, community accounts and institutional member statements.

A SaaS invoice or subscription payment must not directly mutate a community member's balance. Any future billing collection and revenue recognition must use the separately approved commercial billing and financial-core architecture, with idempotency, verified settlement, controlled posting, reversal and reconciliation.

## 5. Current implementation boundary

The repository currently contains billing read-model/dashboard foundations and commercial service/test foundations, but this document does not authorize invoice issuance, subscription mutation, payment initiation, provider settlement, refunds, tax calculation, write-side reconciliation or billing-ledger posting. Confirm the current `docs/billing/SAAS_BILLING_RELEASE_READINESS.md` and `docs/billing/BILLING_RELEASE_READINESS.md` before making a customer-facing commitment.

Do not display a working payment or invoice-creation control when its write workflow is not enabled and verified. Do not store price assumptions in frontend constants as authoritative commercial data.

## 6. Commercial validation

Validate willingness to pay and return on investment through documented institution interviews and supervised pilots. Record the problem, current cost, measured improvement, implementation burden, expected support load, renewal intent and actual signed/paid evidence. Distinguish interest, proposal, signed contract, invoice, received payment and retained customer as separate commercial stages.

## 7. Canonical references

- `docs/commercial/pricing-experiment.md`
- `docs/commercial/pilot-playbook.md`
- `docs/commercial/customer-onboarding-checklist.md`
- `docs/billing/SAAS_BILLING_ARCHITECTURE.md`
- `docs/billing/SAAS_BILLING_FINANCIAL_CONTROLS.md`
- `docs/billing/SAAS_BILLING_RELEASE_READINESS.md`
- `docs/billing/BILLING_USAGE_AND_PRICING_SPECIFICATION.md`
