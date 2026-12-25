# Dashboard and capability status — 25 December 2026

This status separates **theme/source presence** from **operational completion** and **authenticated end-to-end proof**.

## Dashboard and workspace state

| Surface | Source/theme observation | Remaining acceptance evidence |
|---|---|---|
| Main/member dashboard | Canonical route/page and theme-source footprint exist. | Authenticated member-to-account journey; real scoped data; receipt/statement; cross-tenant denial. |
| Platform Admin | Existing admin workspace and navigation/source contracts. | Maker-checker, admin action audits, real queues/configuration, adversarial RBAC and browser E2E. |
| Risk | `AdminRiskDashboard.jsx` and theme/source footprint. | Governed risk inputs, explainable decision lifecycle, persistence, role-specific E2E. |
| Executive | `ExecutiveDashboard.jsx` and theme footprint. | Authoritative query validation, filters, exports and ledger-consistent reporting E2E. |
| Agriculture | `AgricultureDashboard.jsx`, source contract and theme coverage. | Verified farmer/institution, product, transaction, provider settlement and reconciliation journeys. |
| Institution onboarding | Inclusive-onboarding foundations and policy tests exist. | Complete KYB document verification, maker-checker, transactional tenant provisioning and admin activation. |
| Group workspace | Group presentation/navigation/policy contracts exist. | Distinct SACCO, VSLA, Chama, ROSCA and cooperative lifecycle E2E. |
| Commercial billing | Billing source/theme contracts exist. | Authorized subscription lifecycle, verified billing provider reconciliation and live tenant test. |
| BankConnect | Route/page/source contracts exist. | Authorized bank feed/statement ingest, matching and independently reviewed reconciliation. |
| MindCare | Public informational page, feature gates and 10 discovery/policy tests. | Authorized partner/facilities/professionals, consented case workflow, safeguarding and clinical governance. |
| UbuntuFloat | Agent/profile/position/capability foundations and 13 focused tests. | Provider-authorized agent IDs, provider-confirmed balances, real float operations and settlement/reconciliation. |
| USSD | Callback/session/idempotency source contracts. | Shortcode/provider configuration, UAT, callback validation and complete member journey. |
| Offline/device operations | Device/outbox/sync contracts. | Encrypted browser outbox, device revocation, restart, Mongo-backed batch sync and conflict/replay E2E. |
| TITechChat | Canonical route, Redux/message panel and server-controlled availability checks. | Redis Socket.IO adapter and authenticated two-user Playwright E2E; currently disabled by server release flag. |
| Reports | Tenant-scoped report/export service and unavailable metric treatment. | Real database report outputs, role-based exports, browser E2E and finance tie-out. |

The 17 dashboard theme contracts pass, but they are not 17 operational dashboards or 17 completed browser journeys. See `docs/platform/DASHBOARD_INVENTORY.md` for the route/theme source inventory.

## Institution and community financial onboarding

The legacy `frontend/src/pages/onboarding/SaccoRegistration.jsx` and `OnboardingDashboard.jsx` remain in the source but are not mounted as the completed institutional KYB/tenant-provisioning lifecycle. They were not mounted just to make a route visible: the full canonical institution approval, tenant provisioning, RBAC, member consent and financial-account configuration sequence still needs authenticated database-backed proof.

Distinct group policies exist, but the complete lifecycle for each of SACCO, VSLA, Chama, ROSCA and cooperative—including governance, contribution, settlement, ledger, statement, reconciliation and period close—has not been proven as an end-to-end institutional pilot.

## MindCare boundaries

MindCare is not to be represented as a clinic, hospital or clinical treatment provider. Its community programme and feature-flag foundation can be developed further, but live clinical or rehabilitation services require appropriately licensed facilities and registered professionals, partner governance, consent, safeguarding, crisis escalation, access logging, retention policy and data-sharing authority. Ordinary finance admins, SACCOs, lenders and UbuntuFloat agents must not see clinical records. Clinical information must never influence lending decisions.

## UbuntuFloat boundaries

Agent registration is not proof of provider authorization. Distinguish agent-reported, TITech-estimated, pending, unsettled and provider-confirmed positions. No live float financing or agent loan should activate without a verified authorized provider/lender, contractual mandate, product disclosures, controls and genuine settlement evidence.

## Inclusion and insurers

Refugee and host-community participants must be onboarded only through authorized institutional/community partners with purpose-limited consent and data sharing. Insurer onboarding/distribution/underwriting must remain disabled until appointment, licensing, carrier agreements, product disclosures and applicable authority are evidenced. Infrastructure source code does not establish legal authorization.
