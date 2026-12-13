# PDM and Emyooga visibility matrix — 12 December 2026

| Entry point / requirement | Current implementation | Status |
|---|---|---|
| Authenticated programme navigation | Canonical navigation registry item links to `/programmes`; label now reads “Government & Community Development Programmes” | SOURCE UPDATED; browser not run |
| Feature-flag visibility | Navigation and React route use `VITE_GOVERNMENT_PROGRAMMES_ENABLED` | STATIC CONTRACT PASS; production flags remain false |
| Backend protection | API mounted via canonical authenticated tenant middleware and granular permission checks | STATIC CONTRACT PASS |
| PDM independent selection | Persistent “Parish Development Model” selector button | SOURCE IMPLEMENTED |
| Emyooga independent selection | Persistent “Emyooga — Occupational Groups and SACCO Development” selector button | SOURCE IMPLEMENTED |
| PDM deep link | `/programmes?programme=PDM` | SOURCE IMPLEMENTED; browser not run |
| Emyooga deep link | `/programmes?programme=EMYOOGA` | SOURCE IMPLEMENTED; browser not run |
| Refresh / back / forward | Selection is initialized from and synchronized with React Router search params | SOURCE IMPLEMENTED; browser not run |
| Unconfigured programme | Remains selectable and shows “Not configured — create a draft to begin” | SOURCE IMPLEMENTED |
| Disabled backend capability | Existing fail-closed unavailable state retained | STATIC CONTRACT VERIFIED |
| Public homepage | Programme administration is not added to public navigation | PRESERVED |
| Fake section tabs | Count labels now use list semantics, not a nonfunctional ARIA tablist | SOURCE UPDATED |

## Roles represented in the existing menu registry

`PLATFORM_ADMIN`, `TENANT_ADMIN`, `PROGRAMME_ADMIN`, `PROGRAMME_OFFICER`, `PROGRAMME_REVIEWER`, `PROGRAMME_ACTIVATION_AUTHORITY`, `PROGRAMME_AUDITOR`.

Institutional/field/member-facing programme role expansion is not claimed. The backend remains the authority for each action; menu visibility is not a permission grant.
