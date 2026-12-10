# TITech platform progress and current capability boundaries

## Identity, contacts and public social channel

| Item | Current source-of-truth value | Evidence/qualification |
|---|---|---|
| Product | TITech Community Capital | Existing official brand contract |
| Registered organization | TITECH CAPITAL - SMC LTD | Owner-supplied incorporation certificate is recorded; repository states it has not been independently authenticated |
| ERN | 80049233029029 | User-provided certificate record; not a regulatory licence |
| Email | titechcapital@gmail.com | User-supplied contact record |
| Telephone | +256782397907 | User-supplied contact record |
| WhatsApp | +256772123546 | User-supplied contact record |
| Postal correspondence | P.O. Box 601200, Clock Tower, Uganda | Not represented as a physical or registered office |
| Tagline | Community Finance. Stronger Together. | Active brand source; the conflicting older phrase in the supplied historical onboarding prompt was not reactivated |
| Principle | FINANCIAL CORRECTNESS BEFORE CONVENIENCE. | Existing platform operating principle |
| LinkedIn group | https://www.linkedin.com/groups/40605720/ | User-supplied link, now in organization profile and common footer |

## Visual identity and dashboards

The source theme contract already matched all nine official palette values:

- Deep blue `#0030A0`
- Electric blue `#0058D8`
- Bright blue `#0066E8`
- Cyan `#00B8F8`
- Africa green `#008000`
- Lime green `#A8F000`
- Gold yellow `#F8D800`
- Navy ink `#082B67`
- White `#FFFFFF`

The executed theme audit reported: 87 frontend CSS files scanned, zero hard-coded official palette occurrences in those scanned CSS files, 17 dashboard theme contracts, and no missing dashboard contracts. The explicit light/dark runtime and shared semantic tokens were retained. No broad CSS rewrite was made because the existing static contract passed. Browser screenshots and live visual checks could not be run without frontend dependencies/browser tooling.

## Refugee and host-community inclusion

The current source already contains a mounted `/inclusive-onboarding` frontend journey and backend routes for participant identity, refugee-serving partner workflows and insurance. The frontend workflow includes alternate credential types, identity state/review/appeal, partner evidence, insurer institution/licence registration, product/coverage records, consent, enrolment, premium evidence and claims-related operations. The source also includes partner, identity and insurer policy boundaries.

The focused suite `node --test backend/tests/unit/inclusive-onboarding/*.test.mjs` passed **33/33**. This demonstrates the selected source/contract tests only; it does not establish MongoDB transaction execution, a real partner's verification, an insurer's current licence, an executed agreement, underwriting authority, payment processing, or regulatory approval.

## Institution/SACCO/VSLA/Chama/ROSCA onboarding

The repository contains group-domain capabilities and the canonical group routes. However, the legacy SACCO registration page/dashboard and corresponding onboarding API are explicitly documented as unmounted. They were not exposed in this update: repository evidence requires them to be consolidated with authenticated tenant context, RBAC action permissions, server-side draft storage, identity/consent controls, approval transitions, and canonical group financial-account mapping before route activation.

## Financial and security controls

Fresh selected checks passed: the financial static gate (12 canonical files), RBAC security source gate, syntax/source parse gate, and zero-byte regression policy gate. These checks do not replace transactional MongoDB tests, provider callback verification under replay/concurrency, financial settlement, journal posting, reconciliation against authorised provider data, security penetration testing, or disaster-recovery drills.

Commercial billing and member/community funds must remain separate. Missing group financial-account configuration must fail closed. Provider acceptance must not be treated as settlement. No live payment, premium collection, underwriting, insurance distribution, lending, deposit-taking, bank connectivity or disbursement is enabled by this report.
