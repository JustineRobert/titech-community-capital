# TITech platform progress and product truth — 29 November 2026

## Direction and branding

TITech's current strategic position remains provider-neutral community-finance infrastructure and financial evidence/control/reconciliation—not a replacement SACCO core or a conventional wallet. The homepage now explains that position and the institutional segments it is designed to support. The existing official brand/theme assets are already centralized and passed the current theme/contact/profile gates.

## Progress matrix

| Workstream | Current source/evidence state | What this execution changed | What is still required |
|---|---|---|---|
| Public website / landing page | Existing public routing, enquiry/demo flow, shared brand and service discovery | Redesigned and expanded the existing homepage; corrected responsive CSS; strengthened its source-contract tests | Real browser/responsive visual QA, dependency-backed Vite build and E2E; verify every deployed CTA target |
| Official brand/theme | Canonical logo/profile, nine palette colours, light/dark token system | Applied shared identity on the new landing-page surface and re-ran theme/contact gates | Visual browser validation at supported viewport/theme combinations |
| MindCare | Public informational page, route/catalogue discovery, fail-closed capability gates | Homepage product discovery and explicit safety/availability wording; no clinical enablement | Legal/privacy impact review, qualified clinical leadership, facility/professional verification, isolated clinical data domain, staffed crisis process, test/approval evidence |
| SaaS Billing | Three read-oriented dashboards and read-only API | Re-ran read-only test contracts and documented explicit limits; no write-side was fabricated | Resolve the 22 zero-byte files; versioned plan/account/subscription/invoice models and services; canonical payment & ledger integration; settlement, allocation, refunds, collections, browser/database E2E |
| BankConnect | Statement evidence intake/parser foundation and integration status distinction | Homepage presents connectivity carefully and avoids claiming a live bank connection | Authorized bank credentials/agreement, live read-only adapter, real statement sync, reconciliation and external partner evidence |
| Financial core / reconciliation | Canonical transaction, double-entry, provider state and audit architecture retained; static financial gate passes | No financial engine modification; homepage explains evidence and control approach | Runtime DB/Redis tests, ledger replay, provider-failure matrix, real settlement evidence, exception resolution and period-close E2E |
| Community Finance / UbuntuFloat | Existing platform modules and canonical financial boundaries | No parallel finance authority introduced | Run full supported-runtime workflows; establish UbuntuFloat product truth and complete real tenant/group/member financial journeys |
| EduFinance / Agriculture | Existing source-level product foundations and integration directions | Public landing page includes schools and agricultural organizations without overstating availability | Full school/cooperative lifecycle, partner financing controls, payment evidence, allocation and reconciliation E2E |
| Refugee/host community inclusion | Prior source-level partner/inclusive onboarding contracts in repository evidence | Homepage includes inclusive onboarding as a customer/programme segment and does not disclose participant-sensitive data | Partner agreements, operational safeguarding, capacity and privacy reviews, tested programme workflows |
| Insurance | Prior source-level insurer/insurance feature contracts and gated premium workflow | Homepage mentions authorized insurers/intermediaries conditionally, not as confirmed partners | Verify insurer and intermediary licences, contract, product terms, lawful consent, canonical premium-payment adapter and settlement/reconciliation proof |
| Partnership registry and ecosystem claims | Existing proposal/status concepts and product references | Homepage language avoids invented endorsements or live links | Complete registry/public approval controls and verify each relationship/logo/technical status before publication |
| Platform security and operations | Static RBAC/financial checks; source hardening | Re-ran static gates and stored evidence | Independent penetration test, recovery and monitoring, dependency-backed runtime tests and incident drills |

## Key distinction: implementation status

- A visible page is not an operational service.
- A registered API route is not proof of a complete workflow.
- A parser or bank profile is not a live bank integration.
- A provider callback is not settlement evidence.
- A read-only billing dashboard is not a billing write lifecycle.
- A MindCare discovery page is not a clinical or emergency service.
- A source-level insurance feature is not an insurer partnership or licensed coverage.
- A passing static test suite is not production approval.

## Current conclusion

The homepage and source-level brand discovery increment is implemented and contract-tested. Some product foundations are present in the archive, but MindCare clinical operations and the SaaS billing write lifecycle remain incomplete. Full application runtime, provider integrations, browser E2E, backup/restore, external authorizations and the commercial pilot remain open. Platform approval remains false.
