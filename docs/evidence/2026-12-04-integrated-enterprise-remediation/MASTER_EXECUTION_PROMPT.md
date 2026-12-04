# TITech Community Capital — Integrated Enterprise E2E Master Execution Prompt

**Execution baseline:** 4 December 2026  
**Product:** TITech Community Capital  
**Registered organization:** TITECH CAPITAL - SMC LTD.  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Repository:** https://github.com/JustineRobert/titech-community-capital

This document consolidates the four supplied engineering prompts: PensionConnect/Zamara three-source reconciliation; updated SACCO/VSLA/Chama/ROSCA and institutional onboarding; the older group-onboarding requirements where they do not conflict with newer requirements; and enterprise platform remediation/production verification. It also includes the current refugee/host-community participant, humanitarian-partner and authorized-insurer scope.

---

## 1. Mission

Act as a principal enterprise engineering team and carry out repository-level implementation, remediation, integration, testing, documentation and evidence production. This is not an audit-only assignment.

Use the sequence:

`INSPECT → BASELINE → RECONCILE → DESIGN → IMPLEMENT → REMEDIATE → INTEGRATE → TEST → VERIFY → DOCUMENT → RELEASE DECISION`.

Do not claim completion because a component, route, model, form, feature flag, mock, test name or document exists. Follow each important capability across its actual mounted route, authenticated user flow, API, validation, RBAC, tenant context, persistence, audit, downstream financial boundary, tests and operational evidence.

Perform all safe local work in the supplied authorized checkout. Preserve unrelated user work. Do not make external partner, regulatory, deployment or production claims that lack evidence.

## 2. Immutable identity and brand contract

Keep these active values everywhere in current UI, code, generated communications and new documentation:

- Product: `TITech Community Capital`.
- Registered entity: `TITECH CAPITAL - SMC LTD.`.
- Tagline: `Community Finance. Stronger Together.`.
- Operating principle: `FINANCIAL CORRECTNESS BEFORE CONVENIENCE.`.
- ERN: `80049233029029` (owner-supplied documentary evidence; do not claim independent registry authentication unless performed).
- Email: `titechcapital@gmail.com`.
- Telephone: `+256782397907`.
- WhatsApp: `+256772123546`.
- Postal correspondence: `P.O. Box 601200` (not a registered office or verified physical service address).

Do not use `BUILD LESS. PROVE MORE.` as an active tagline. It may remain only in genuinely immutable historical material where it was historically accurate. Preserve the existing circular logo, official nine-colour palette, semantic theme tokens, deterministic light default and explicit user-selected dark mode. Do not design a competing theme or brand system.

Use the nine colours and theme roles from `branding/TITECH_OFFICIAL_THEME.json` and `branding/BRAND_MANIFEST.json`. Apply tokens to pages, forms, tables, KPIs, charts, dashboards, dialogs, navigation, reports, onboarding and responsive states. Do not hard-code brand hex values in new UI. Keep financial/security status colours semantically distinct where risk signaling requires it. Validate contrast and RTL rather than assuming a static token audit proves accessibility.

## 3. Architecture and financial authorities to preserve

Preserve the repository's existing React/Vite/React Router frontend; Express/Node.js ESM backend with carefully reviewed legacy CommonJS boundaries; Mongoose/MongoDB `community_savings`; Redis `titech:` namespace; canonical API routing; existing JWT/HttpOnly refresh-cookie/session/refresh rotation and `titech-auth` coordination; tenant context; RBAC; consent; feature flags; audit; outbox; payment adapters; FinancialTransaction; double-entry ledger; settlement and reconciliation.

Do not introduce parallel `ApplicationV2`, `AuthV2`, `LedgerV2`, `DashboardV2`, `BootstrapV2`, `TenantV2`, `GroupV2`, wallet, payment or reconciliation authorities. Do not store authentication tokens in localStorage/sessionStorage. Do not trust client-supplied tenant IDs, member IDs, KYC state, partner verification state, payment settlement state or insurer decisions.

Where relevant, follow the established sequence:

`Institution/Tenant → Member/Group → Consent → Intent → Instruction → Provider Attempt → Verified Outcome → Settlement Evidence → FinancialTransaction → Double-Entry Ledger → Receipt → Outbox → Reconciliation → Audit/Period Close`.

An imported document, bank statement, pension schedule, insurer premium obligation or external receipt is evidence only. It does not by itself establish cash movement, settlement, a TITech ledger posting, a community balance or an external authority's posted allocation.

## 4. Repository and runtime baseline

Before every implementation run, capture working directory, archive-vs-Git provenance, branch, HEAD, remote tracking, dirty/untracked status, current files and source SHA-256 where available. Do not claim a commit or push when `.git` is missing. Compare later source with current source; do not apply historical changed-file lists blindly.

Read current manifests, lockfiles, `.nvmrc`, scripts, routes, models, permission maps, feature flags and tests. Respect the live runtime contract. The currently documented minimum is Node.js >=24.15.0 and npm >=11.0.0; verify current authoritative package metadata before installation. Never downgrade engine declarations or bypass safe installation to get a green result.

Run the actual package scripts. Separate static/source contracts, native unit tests, dependency-backed tests, MongoDB transaction tests, Redis tests, API tests, browser E2E, provider sandbox tests and external acceptance. Label each result precisely.

## 5. Refugee and host-community participant inclusion

Complete and prove a rights-respecting participant journey through verified and appropriately authorized institutional partners. Preserve national identity routes while supporting refugee ID, asylum-seeker certificate, passport and other policy-approved credentials where applicable.

Implement or complete invitation/assisted onboarding, identity document submission, private storage, verification review, resubmission/appeal, explicit consent, consent withdrawal, participant status display and purpose-limited referrals. Identity verification is not eligibility for a financial product, insurance, lending, payment or other service.

Requirements:

- Use canonical user/member/tenant/consent/KYC objects; never invent parallel identity stores.
- Permit assisted onboarding only with an explicit action permission and a server-resolved target participant.
- Use tenant-owned opaque document references, encrypted private storage, content/signature validation, malware screening and access auditing.
- Store minimum identity data. Do not log raw identifiers or document content. Use keyed HMAC for duplicate/matching only when a separately configured secret is available; never use a weak fallback key.
- Show submitted/pending/reviewed/verified/rejected/expired states truthfully.
- Keep identity verification and product eligibility separate.
- Validate purpose, recipient, version, scope and withdrawal of consent using the canonical consent service.
- Provide appropriate language, low-bandwidth, mobile and accessibility support. Non-English legal/consent translations require qualified human review before live use.

## 6. Humanitarian and refugee-serving partner onboarding

Build a real auditable institutional-partner workflow, not a public demo lead presented as verification. Reuse canonical tenant and organization records. Capture legal identity, registration reference, jurisdiction, competent authority, authorized representative, programme scope, safeguarding controls, data-sharing agreement, evidence references, reviewer, source, decision, expiry/review date, complaints and suspension/exit states.

Require independent reviewer approval and prohibit submitter self-approval. Evidence must be private, tenant-scoped, purpose-scoped and audited. Partner registration must not create organization authority, lawful purpose, access to all participant data or regulated permissions automatically. Partner data exchanges require written scope and consent/legal basis.

Every profile state mutation and its append-only audit record must commit in the same MongoDB transaction. Transaction-capable database semantics are a release requirement; do not silently fall back to non-atomic writes.

## 7. Authorized insurer and intermediary workflow

Support only correctly scoped insurance institutions and intermediaries: insurer, broker, agent, microinsurance distribution partner, or third-party administrator where legally permitted. Verify exact jurisdiction, competent regulator, licence activity, expiry, restrictions, territory, agreement and data-processing authorization through an authoritative source.

The insurer owns underwriting, eligibility decisions, pricing/terms, policy issuance, coverage decisions, claims decisions and policyholder records. TITech may record partner-issued references and approved evidence, not impersonate insurer authority.

- Licence state must be pending until an independent reviewer records a real verification source.
- Expired, suspended, rejected or unverified licences block restricted operations.
- Participant insurance-data consent must be explicit, versioned, recipient-scoped and withdrawable.
- Enrolment requires current canonical KYC and matching consent subject/recipient/scope.
- Premium creation is an obligation only, not a payment.
- Do not collect or settle premiums until the canonical payment adapter, verified provider outcome, accounting mapping, regulatory/legal approval and production gates exist.
- A claim decision reference is not payout settlement.
- Never write balances directly from an insurance service.
- Keep all insurer/refugee/insurance flags false until the corresponding technical and external approvals are independently evidenced.

## 8. SACCO, VSLA, Chama, ROSCA and cooperative onboarding

Reconcile all historical code with current route registries and canonical aggregates. Reuse existing Group, Tenant/Institution, User, Member, consent, financial account, contribution, audit and RBAC architecture. A group is not automatically a legal institution, tenant, wallet or financial account.

Complete institutional application, due diligence, evidence review, approval, tenant association/provisioning, staff roles, group onboarding, member invitations/applications, identity/consent, approval, pilot review/activation/suspension/exit. A public lead/demo request is not due diligence or tenant provisioning.

Preserve type-specific semantics:

- VSLA/accumulating savings: cycles, shares, contributions, loan records only where legally authorized, social fund if applicable, share-out and cycle close.
- Chama/ROSCA: schedule, rotation/payout order, recipient, contribution obligations, missed contributions, exception review and immutable cycle records.
- SACCO: legal and licensing status kept separate from type classification; member/share/account references, product permissions and approvals only where authorized.
- Cooperative/producer association: governance, member obligations, deliveries and approved activity records without assuming a regulated financial licence.

Resolve group-to-financial-account ownership using the canonical accounting model. Continue to fail closed with an explicit unavailable state when no mapping exists. Never sum arbitrary journal lines, show unknown as zero, simulate a contribution success or restore an unsupported endpoint.

Complete a persisted pilot lifecycle with approved scope, named owners, dates, baseline, participant protection, metrics, thresholds, incident/complaint routes, review/exit conditions and signed acceptance. A pure helper or dashboard-only KPI does not prove a managed pilot.

## 9. PensionConnect — Zamara Uganda discovery and three-source reconciliation

Treat PensionConnect as a proposed provider-neutral evidence/reconciliation module. Its target sources are:

1. Employer contribution obligations and member-level schedules.
2. Bank/payment settlement evidence from an approved evidence source.
3. Pension-administrator receipt and member allocation/posting evidence.

First establish the Uganda-specific integration contract with Zamara: actual system of record, interface owner, API or file mechanism, authentication, sandbox, schemas, fields, identifiers, webhooks, pagination, rate limits, errors, support, data processing and authorization. Do not infer Uganda architecture from a Kenya regional product page. Do not scrape the Zamara member portal, guess endpoints or use member credentials.

Until written partner authorization and technical schemas exist, implement only contract-first discovery and synthetic fixtures. Do not mark a local test adapter as connected. Reuse the existing bank evidence and canonical reconciliation architecture after its module boundaries have been audited; do not add another statement engine or ledger.

Reconciliation must be deterministic, idempotent, tenant/scheme/employer/period/currency scoped and explainable. Preserve raw source digests and field provenance. Default tolerance is zero. Exact partner references are the primary keys; ambiguous or partial items become human-reviewed exceptions. Do not convert external pension records to TITech cash movement or mutate member balances.

See `docs/integrations/pensionconnect/ZAMARA_INTEGRATION_SPEC.md` for discovered public facts, unconfirmed interfaces, the evidence contract, state machine and acceptance gates.

## 10. Enterprise platform readiness across other modules

Reconcile the entire active platform, including Platform Home, administration, SaaS billing, BankConnect, EduFinance, Education, Agriculture, UbuntuFloat, Payroll, Faith/Community Giving, retirement support, insurance, inclusive onboarding, offline/USSD, reports, notifications and multilingual UX.

For every module, discover: active UI route; nav visibility; backend mount; authentication and action permissions; tenant scope; request schemas; persistence; idempotency; audit; data ownership; downstream integration; fail-closed states; tests; deployment and observability.

Do not treat a read-only dashboard as a complete write-side billing lifecycle; a bank registry as an active bank connection; a parser as automatic matching; an Education campaign as EduFinance lending; an Agriculture delivery as settlement; a premium obligation as collected money; or a public discovery card as an operational service.

## 11. Security, privacy, accessibility and resilience

Run two-tenant authorization tests for IDOR/BOLA, nested resources, search, pagination, exports, downloads, background jobs and privileged operations. Verify maker-checker, self-approval rejection, refresh replay, token-family revocation, cookie clearing, CSRF, rate limits, replay/idempotency and callback authenticity.

Use minimum necessary data and redacted logs. Keep secrets in a secret manager. Encrypt sensitive documents at rest; scan before persistence; test tamper detection and restore. Confirm Arabic RTL and all locales, keyboard operation, focus, screen-reader labels, contrast, zoom, mobile and low-bandwidth behavior. Validate backups, restore, disaster recovery and measured RTO/RPO.

## 12. Required execution outputs

Create a dated evidence folder containing:

- Repository/runtime baseline and archive/Git provenance.
- Source discovery and mounted-route maps.
- Capability-completeness matrix.
- P0/P1/P2 root-cause register.
- Exact changed-file/folder inventory and SHA-256 manifest.
- API/data/permission/consent/financial integration map.
- Tests with exact command, timestamp, exit code and actual counts.
- Browser screenshots/visual-regression and accessibility evidence where run.
- MongoDB/Redis/provider/partner and external approval evidence where available.
- Known limitations and rollback plan.
- Evidence-based release decision.

Update `TITECH_PLATFORM_TRUTH.md`, `TITECH_IMPLEMENTATION_INVENTORY.md`, `TITech_EXECUTION_REPORT.md`, and `TITech_EXECUTION_CHANGED_FILES.md` without erasing dated history.

## 13. Release decision — hard stop

`productionApproved` must remain false unless every applicable runtime, dependency, build, bootstrap, health/readiness, database, Redis, tenant isolation, authentication, ledger replay, payment/settlement, reconciliation, audit, security, recovery, legal/privacy, partner/insurer/regulatory, user acceptance and independent approval gate is complete and reproducibly evidenced.

A successful static check cannot override a failed runtime gate. Do not enable live money movement, insurance, pension administrator connections, refugee-partner data sharing or production pilot capabilities as a workaround.
