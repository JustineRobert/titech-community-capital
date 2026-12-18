# Provider and institutional integration matrix — 18 December 2026

| Domain / provider | Source foundation observed | Local implementation status | External evidence still required | Operational status |
|---|---|---|---|---|
| MTN MoMo Uganda | Existing payment-provider integration boundary and canonical transaction services | No new live Agent Float, Payroll or EduFinance production adapter certified in this increment | Merchant/agent contract, product/API permission, partner docs, sandbox credentials, UAT, production approval, settlement and tariff evidence | Existing provider capability only; new feature money movement NOT VERIFIED / disabled where gated |
| Airtel Money Uganda | Existing provider integration boundary | No new live agent-finance, payroll or school-fees integration certified | Country-specific API/partner agreement, credentials, disbursement entitlement, UAT and fees | NOT VERIFIED |
| Safaricom M-Pesa (Kenya etc.) | Generic provider extension boundary | No Uganda service claim; no production M-Pesa payroll/agent-finance path implemented here | Country and product eligibility, Daraja permissions, contract, sandbox/UAT and reconciliation | NOT CONNECTED in these workstreams |
| Uganda banks | BankConnect module; statement evidence/import foundation | No new direct bank API or H2H payment connection certified | Bank agreement, bank API/host-to-host spec, security, account ownership, test account, file/API UAT | Statement import is not a bank API connection |
| Payment aggregators | Provider-neutral integration boundaries | No new aggregator certification | Regulatory status, supported destination rails, contract, APIs, fees, settlement schedule, UAT | NOT VERIFIED |
| Agent float lenders (e.g. banks/MFIs/finance providers) | Existing loan/partner boundaries; legacy UbuntuFloat advance path is not safely mounted | No operational agent loan marketplace path enabled; advance capability corrected to disabled until active agent model/route mapping exists | Lender license/authorization, product terms, referral/distribution contract, decision API, disbursement and servicing specs | REFERRAL / DISCOVERY ONLY; no lender partnership inferred |
| School-fees lenders | EduFinance application-intake foundation | Applicant intake plus narrow school-specific consent; no verified school registry, lender decision, offer, agreement, disbursement, repayment or receipt workflow | Licensed partner, school verification, product terms, APIs, credit decision, executed agreements, settlement/receipt evidence | APPLICATION INTAKE ONLY; lender/disbursement disabled |
| Schools | Existing EduFinance intake | New parent/guardian application experience accepts a school tenant/reference and invoice identifiers but does not attest school/invoice validity | Institution and campus licence checks, authorized signatory, finance account verification, SIS/API/statement evidence | Not school-onboarded through an end-to-end verification system |
| Insurance institutions | Existing `backend/modules/insurance` foundation | Existing institution workflow remains subject to existing gates; no policy issue or premium settlement certified | Insurer/agent appointment, product filing/approval as applicable, policy admin contract, premium trust/settlement, claims delegation, privacy terms | PARTNER WORKFLOW FOUNDATION; no insurer status or coverage authority implied |
| Refugee / host-community partners | Existing `backend/modules/refugee-partners` foundation and inclusive-onboarding test coverage | Existing partner/onboarding boundaries retained; no new field partner or payments integration proven | Legitimate institutional partner, mandate, funding agreement, safeguarding, consent, data sharing, field verification, disbursement/receipt controls | INSTITUTIONAL PARTNER ONBOARDING FOUNDATION; production operations not enabled |

## Rules

- Provider names in discovery lists are not proof of partnership, license, contract, API access or supported product.
- An adapter or simulator is not a live integration.
- Provider acceptance is not settlement; lender approval is not disbursement; settlement is not school receipt.
- Unknown outcomes remain `UNKNOWN`; there is no blind second instruction after timeout.
- No provider PIN, USSD PIN or user mobile-money credential is stored.

## Payroll fee status

No complete new payroll tariff-authority or immutable fee quote implementation is claimed by this increment. Existing route/gateway code must be assessed against executed provider contracts and current effective-dated schedules. Provider costs, TITech service fees, taxes and salary principal must remain distinct. Do not silently reduce employee net pay; fee allocation requires legal/contractual basis and employer mandate.
