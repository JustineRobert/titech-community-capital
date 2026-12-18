# Release-readiness matrix — 18 December 2026

Status meanings: **PASS** = locally executed and evidenced; **PARTIAL** = useful implementation exists but end-to-end conditions remain open; **BLOCKED** = an external or environment dependency prevents acceptance; **NOT VERIFIED** = source exists but runtime/live evidence is absent; **NOT IMPLEMENTED** = required workflow is absent from the active product path; **NOT RUN** = no valid execution evidence.

| Acceptance area | Status | Evidence / reason |
|---|---|---|
| Official brand, nine colours, light/dark tokens | PASS (source audit) | 25 theme checks; 96 non-brand CSS files and 17 dashboard contracts covered. No visual live browser acceptance claimed. |
| Legal entity and contact constants | PASS (source gate) | Organization and contacts match owner-supplied values; registry evidence not independently validated. |
| Existing auth, tenant, RBAC, audit architecture | PASS (static/focused gates) | RBAC and financial static gates passed; complete adversarial browser isolation is NOT RUN. |
| UbuntuFloat agent profile and manual positions | PARTIAL | Current service supports profile/manual observations; observations remain unverified and non-settlement. Agent lifecycle/outlets/provider mapping are incomplete. |
| UbuntuFloat provider identity mapping | NOT IMPLEMENTED | Distinct MTN/Airtel/M-Pesa identifiers not yet linked in active agent profile path; capability false. |
| UbuntuFloat advances/float lending | BLOCKED | Legacy advance implementation is unmounted and uses a different agent model; safe capability reporting set false. No active loan marketplace/disbursement route accepted. |
| MTN/Airtel/M-Pesa live agent wallet connectivity | NOT VERIFIED | No provider contracts, production credentials, partner UAT or settlement evidence. |
| Payroll batch foundation | PARTIAL | Upload, approve, process, reconcile/report/retry route contracts and batch models exist; full employer/employee lifecycle and all-rail execution not proven. |
| Payroll employer/employee KYB and bulk workforce onboarding | NOT IMPLEMENTED as complete workflow | Existing models/foundations are not an end-to-end approved employer provisioning + beneficiary verification lifecycle. |
| Payroll fee quote and tariff governance | NOT IMPLEMENTED as complete canonical engine | No evidenced complete immutable per-batch quote/fee accounting workflow in this increment. |
| EduFinance parent/guardian intake | PARTIAL | New authenticated intake, specific school-recipient consent, ownership checks and applicant-only listing implemented and focused tested. |
| EduFinance school/campus verification and invoices | NOT IMPLEMENTED | No complete school KYB/licence, campus authority, school account ownership and authoritative invoice registry proof. |
| EduFinance lender catalogue/decision/offer/agreement | NOT IMPLEMENTED | No live lender product, underwriting response, offer, agreement or credit decision integration verified. |
| EduFinance disbursement/repayment/school receipt | NOT IMPLEMENTED / BLOCKED | No authorized lender/rail sandbox and no verified financial golden path. |
| BankConnect direct bank API | NOT VERIFIED | Existing statement evidence/import must not be misrepresented as bank API or payment rail. |
| Refugee / host-community partner flows | PARTIAL | Existing partner foundations and inclusive onboarding tests pass; no partner mandates/field pilot/controlled funds evidence. |
| Insurer institutional flows | PARTIAL | Existing insurance foundations; no appointment, product authority, policy issuance, premium settlement or claims delegation proven. |
| Node/npm supported runtime | BLOCKED | Actual Node 22.16.0/npm 10.9.2, required Node 24.15.0/npm 11+. |
| Backend production build | BLOCKED | `pino` dependency absent because no dependencies installed. |
| Frontend production build | BLOCKED | `vite` executable absent because no dependencies installed. |
| Jest/Vitest full suites | BLOCKED | Jest and Vitest executables absent. Native focused test subsets ran. |
| MongoDB replica-set and Redis integration | NOT RUN | Services/credentials not available in this execution environment. |
| Browser E2E and cross-tenant adversarial tests | NOT RUN | Playwright/browser dependencies and deployed test access not available. |
| Current remote source identity | PARTIAL | GitHub public page shows `main` and short id `bc6b039`; full SHA and archive ancestry not obtained. |
| Vercel source SHA / full authenticated app E2E | NOT VERIFIED | Only JS-required shell was retrieved; no deployment SHA. |
| Render source SHA / health / readiness | NOT VERIFIED | Health and readiness endpoints not retrieved; no deployment SHA. |
| Production approval | BLOCKED | Gate requires protected approval evidence; keep `productionApproved=false`. |

**Release decision: PARTIALLY IMPLEMENTED — NOT READY FOR PILOT OR PRODUCTION MONEY MOVEMENT.**
