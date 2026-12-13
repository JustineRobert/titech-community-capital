# TITech Community Capital — 12 December 2026 source-archive remediation

## Authoritative identity

- Product: **TITech Community Capital**
- Registered organization: **TITECH CAPITAL - SMC LTD.**
- ERN: **80049233029029** (owner-supplied; this report does not independently authenticate the registry record)
- Official tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- Email: `titechcapital@gmail.com`
- Telephone: `+256782397907`
- WhatsApp: `+256772123546`
- Postal correspondence: `P.O. Box 601200`

The shared brand/contact gate confirms the above values are already wired through the canonical organization profile and frontend contact source. No duplicated company identity or alternate tagline was introduced.

## Source provenance and limits

The input was `/mnt/data/titech-community-capital-main.zip`, SHA-256:

`489689f265c7ba8574beda174420d6bdedc4535afc5977ad9007ba645ebc78ad`

The archive contains 4,550 file entries and no `.git` metadata. The working directory is therefore an archive checkout, not a Git working tree. A remote lookup of `https://github.com/JustineRobert/titech-community-capital` could not resolve GitHub from this execution environment. Consequently, this work does not establish the current remote `main` SHA, Git ancestry, whether the remote is newer than the archive, or whether any commit was pushed. The uploaded ZIP is the verified baseline used for this local increment.

The environment reports Node `v22.16.0` and npm `10.9.2`, below the repository contract of Node `>=24.15.0` and npm `>=11`. Root, frontend and backend `node_modules` are absent. Native Node tests and source gates can run; dependency-backed builds, full lint, Jest/Vitest, real browser E2E and live DB/provider tests cannot be claimed.

## Existing capability discovery

| Capability | Present in archive | Verified here | Current boundary |
|---|---|---|---|
| Official identity/contact | Canonical JSON/JS profile, footer/legal consumers | Organization gate 14/14; contacts gate 9/9 | Owner-supplied registration/contact data not independently authenticated |
| Official visual theme | Nine-color palette, semantic tokens, explicit light/dark runtime | Theme audit PASS; 88 CSS files consume tokens; 17 dashboard theme contracts | Audit is source-level, not screenshot/browser visual QA |
| Refugee/host-community inclusion | Inclusive onboarding page and route, identity/KYC consent workflow, refugee-serving partner module, secure evidence boundary | Focused identity, consent, route, partner and document security contract tests pass in the 54-test run | Feature flags remain false; real partner authorization, production identity issuer checks, legal/privacy approval and live evidence flows are not established |
| Insurer support | Insurer profile/licence, products, enrolment, premium record, claims and external decision reference workflows | Policy and transaction-contract tests pass in the 54-test run | Licence must be independently verified; premium/payout adapters remain unregistered; live financial processing remains false |
| PDM/Emyooga | Shared government-programmes page/API, PDM and Emyooga catalogue/policies, beneficiary/organisation/application/funding-request workflows, role-aware navigation | Government programme policy tests pass in the 54-test run | `TITECH_GOVERNMENT_PROGRAMMES_ENABLED=false` and external-approval flag false; programme navigation therefore remains hidden; no official government integration/funding/settlement is claimed |
| Browser offline outbox | IndexedDB local queue, sync hook and backend API contracts | Local owner/hash/update tests and backend readiness contract tests pass | Backend sync readiness remains `NOT_READY`; no server-side ACK or offline money movement is enabled |
| Institutional SACCO onboarding | Existing group/institution capabilities, but the latest truth file records the dedicated institutional SACCO registration UI/API as unmounted | Not established by this targeted run | Do not claim full institutional onboarding, tenant provisioning or member-finance golden path |

## Implemented in this increment

1. Versioned the browser IndexedDB outbox to schema version 3 and added a compound owner-scoped idempotency index. Existing rows are not deleted during upgrade.
2. Added transaction-scoped idempotency lookup. Exact repeats are idempotent; conflicting keys and ambiguous legacy duplicates fail closed instead of overwriting queued work.
3. Removed the insecure random event-ID fallback. Web Crypto is required for event identifiers and SHA-256 integrity metadata.
4. Added bounded JSON payload validation/copying and enqueue-time immutable-envelope hash verification.
5. Restricted local mutations to delivery metadata. A browser-side mutation cannot rewrite owner, event ID, idempotency key, payload or hash, and cannot assign `SYNCED` locally.
6. Added regression coverage for payload tampering, circular/non-JSON values, non-finite numbers, idempotency metadata updates and acknowledgement-state spoofing.
7. Documented offline queue data-classification limits and retained the backend's independent readiness gate.

## Safety and release decision

All of the following remain disabled in the supplied environment: refugee partner onboarding, insurer onboarding/operations/live premium processing, government programmes/external government approvals, offline sync and offline reconciliation. Production approval remains **`productionApproved=false`**. This is a source-archive improvement and focused test increment only. It does not constitute production readiness, regulatory approval, insurer appointment, government integration, institutional partnership, live financial capability or deployment approval.
