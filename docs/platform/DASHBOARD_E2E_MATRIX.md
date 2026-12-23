# TITech dashboards — E2E acceptance matrix

| Dashboard/workspace | Role scope to verify | Data source | Current evidence | Browser E2E |
|---|---|---|---|---|
| Main member dashboard | Authenticated member, tenant-scoped | Existing member/group/account APIs | Static theme and navigation contracts | NOT RUN |
| Platform Admin | Platform Admin only | Admin services and audit | Admin dashboard contract tests; RBAC static gate | NOT RUN |
| Risk dashboard | Authorized risk/compliance roles | Risk services | Theme root exists | NOT RUN |
| Executive dashboard | Authorized executive/platform roles | Reporting/metrics services | Theme root exists | NOT RUN |
| Agriculture | Institution/role-specific | Agriculture services | Agriculture dashboard contract test in CI chain | NOT RUN |
| Institution onboarding | Applicant/reviewer/institution admin | Inclusive onboarding and institution services | 34 inclusive onboarding contracts | NOT RUN |
| Group workspace | Group Admin/member/finance roles | Canonical group, member, financial services | 6 SACCO/VSLA route/policy contracts | NOT RUN |
| Commercial Billing | Platform billing permissions | Billing/usage services | Theme contract; admin dashboard suite | NOT RUN |
| BankConnect | Authorized bank operations | BankConnect services | Theme and source tests | NOT RUN |
| MindCare | Public information now; clinical roles only after approval | Public content and feature gate | 10 policy/discovery tests | NOT RUN |
| UbuntuFloat | Admin/agent roles subject to gates | Agent/profile/position APIs | 13 module tests; capability policy hard-disables live money | NOT RUN |
| USSD operations | Authorized platform/provider operations | USSD registry and metrics | 10 provider/menu tests; callback gate | NOT RUN |
| Offline/device operations | Tenant Admin/authorized field operations | Offline device/outbox/sync | 10 offline owner tests; sync readiness contract | NOT RUN |
| TITechChat | Authenticated tenant members | Chat persistence/socket service | 17 static/source checks; Redis adapter and two-user E2E blocked | NOT RUN |

## Required browser proof for each active dashboard

- Authenticated route access; unauthorized roles rejected.
- Tenant A cannot read or mutate Tenant B data.
- Real backend API data, not fixtures masquerading as production.
- Loading, empty, error, conflict and success states.
- Desktop, tablet and mobile.
- Light and dark theme.
- Keyboard-only navigation and screen-reader names.
- Refresh/session expiry/refresh-token rotation behavior where relevant.
- Audit event and persisted-state verification for writes.

No dashboard is classified as browser-E2E verified in this source-only execution.
