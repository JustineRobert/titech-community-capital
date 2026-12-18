# UbuntuFloat deployment and rollback gate — 18 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; not independently registry-verified here)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com  


1. Rebase/port changes against the verified remote GitHub `main`; the provided ZIP has no Git ancestry.
2. Use Node.js 24.15.0 and npm 11+; perform the repo-approved deterministic install.
3. Run UbuntuFloat-focused tests, all backend Jest and frontend Vitest, build gates, Mongo replica-set tests, Redis, and authenticated Playwright two-tenant tests.
4. Confirm agent position observations are still non-settlement and money-moving capabilities remain disabled.
5. Do not set provider production flags unless contract, credentials, partner UAT, callback verification, limits, settlement and independent production approval evidence exist.
6. Verify exact GitHub SHA and matching Vercel/Render deployments; smoke-test `/api/v1/health` and `/api/v1/ready` and authenticated UI routes.
7. Rollback by reverting the reviewed source commit and restoring the last known environment flag values. Do not delete or reverse financial records as a code rollback. Any financial correction requires canonical reversal/reconciliation procedures.

Current deployment status: no deploy performed; Vercel/Render SHA not verified; `productionApproved=false`.
