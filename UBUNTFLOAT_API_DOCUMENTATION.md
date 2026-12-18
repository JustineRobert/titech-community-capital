# UbuntuFloat API capability notes — 18 December 2026

**Product:** TITech Community Capital  
**Registered entity:** TITECH CAPITAL - SMC LTD.  
**ERN:** 80049233029029 (owner-supplied; not independently registry-verified here)  
**Official tagline:** Community Finance. Stronger Together.  
**Operating principle:** FINANCIAL CORRECTNESS BEFORE CONVENIENCE.  
**Official contacts:** titechcapital@gmail.com · +256782397907 · WhatsApp +256772123546 · P.O. Box 601200  
**Repository:** https://github.com/JustineRobert/titech-community-capital  
**Frontend:** https://titech-community-capital.vercel.app/  
**Backend:** https://titech-community-capital.onrender.com  


## Preserved API surface

- `GET /api/v1/ubuntu-float/capabilities`
- The existing authenticated `/api/v1/ubuntu-float` agent profile, review and position observation routes in the module router.

The route inventory must be taken from `backend/modules/ubuntu-float/ubuntuFloat.routes.js` and the canonical API composition at build/release time; do not infer a provider transaction endpoint from capability names.

## Capability truth

- Agent profile actions are controlled by existing `ubuntu-float:agent:*` actions and tenant middleware.
- Manual position observations are not provider-verified financial balances.
- `advanceApplications.enabled` is false until a supported route and model identity exist in the active module.
- Provider identity mapping is false until country/provider-specific references have a verified schema and workflow.
- No public unauthenticated operation, provider PIN collection or live transfer action is introduced by this increment.

No new live money-moving API is claimed.
