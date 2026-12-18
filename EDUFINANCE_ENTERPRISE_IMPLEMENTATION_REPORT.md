# EduFinance enterprise implementation report — 18 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; not independently registry-verified here)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com  


## Implemented now

The previously information-only EduFinance page now provides an authenticated parent/guardian application-intake interface controlled by the frontend discovery flag and the backend's authoritative feature flag/permission. It obtains school-specific, purpose-limited consent through TITech's existing consent authority; validates that consent belongs to the authenticated applicant and specified school; requires the consent reference during application submission; uses the existing idempotency and transaction path; and shows only the authenticated applicant's own applications. Monetary inputs are integer UGX values. The UI explains that application submission is not an approval or a payment.

Backend consent metadata has explicit notice version, purpose and data category. Consent only covers the stated school-specific application/invoice-reference disclosure. It does not grant permission to send data to a lender, credit bureau, insurer or any unrelated third party.

## Not complete

School and campus KYB/licence verification, school-account ownership, authoritative invoice verification, parent legal guardian evidence, lender onboarding/catalogue/product authorisation, underwriting/decision API, offer and agreement signature, school-directed disbursement, payment settlement, school receipt, repayments, servicing, dispute handling and lender/provider/school reconciliation remain incomplete or externally blocked. No full school fees money path is proved.

See `docs/evidence/2026-12-18-enterprise-agent-payroll-edufinance/` for tests, matrices and exact changes.
