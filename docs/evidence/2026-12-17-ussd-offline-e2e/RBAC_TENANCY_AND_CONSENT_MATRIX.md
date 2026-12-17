# RBAC, tenancy and consent matrix

| Actor | USSD read-only access | Offline capture | Offline sync | Financial mutation |
|---|---|---|---|---|
| Platform admin/support | No member access by default; scoped audited support only | No default access | No default access | No default financial authority |
| Institution admin | Only own institution scope and explicit permission | Governance records as authorized | Only with explicit `offline:sync:submit` and device authorization | Subject to institution policy and maker-checker |
| Group officer | Own authorized groups | Minimum operational draft only | Server validates current group membership/consent | Only via canonical approved workflow |
| Field officer | Only assigned participants/groups | Minimum operational capture | Server validates current device, tenant, user and role | No offline posting |
| Member | Own account and permitted read-only menu | No privileged group write | Own device/session with server authorization | Only through canonical member-authorized online workflow |
| Finance maker/checker | Read as authorized | No sensitive financial drafts offline | No bypass of canonical maker-checker | Existing separation-of-duties rules apply |
| Auditor | Read-only, purpose-limited | No mutation | No sync mutation unless separately approved | No default approval or posting |

## Enforced boundaries

- Browser hidden controls or menu selections do not grant authority.
- Server tenant/user/device context is derived from authenticated middleware and registered device state, not client-supplied fields.
- Event payload ownership claims are not trusted; server checks the authenticated tenant/device and trusted actor.
- Consent must be checked against the current canonical consent/member context by the domain service before any sensitive operation.
- Device revocation, user suspension, tenant suspension or consent revocation must block new sync actions.
- The offline routes require server-side capability, RBAC, device-authentication and readiness checks.

The exact institution/role/action grant matrix must still be reviewed against the deployed permission catalog and demonstrated with two-tenant adversarial database/browser tests. This matrix documents the required contract, not a completed penetration test.
