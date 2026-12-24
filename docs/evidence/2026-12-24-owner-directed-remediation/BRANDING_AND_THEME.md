# Official branding and theme verification — 24 December 2026

## Canonical identity

- Product: **TITech Community Capital**
- Registered organization: **TITECH CAPITAL - SMC LTD.**
- Official tagline: **Community Finance. Stronger Together.**
- Operating principle: **FINANCIAL CORRECTNESS BEFORE CONVENIENCE.**
- ERN: `80049233029029` (owner-supplied certificate record; registry authenticity/current standing not independently authenticated in this run)
- Email: `titechcapital@gmail.com`
- Telephone: `+256782397907`
- WhatsApp: `+256772123546`
- Postal correspondence: `P.O. Box 601200` (user-supplied; not represented as a registered office)
- LinkedIn group: https://www.linkedin.com/groups/40605720/

The active application tagline is **Community Finance. Stronger Together.** The obsolete phrase “BUILD LESS. PROVE MORE.” is not the active product tagline. No legacy tagline was introduced by this increment.

## Official nine-colour palette from `branding/TITECH_OFFICIAL_THEME.json`

| Semantic role / palette key | Official value |
|---|---|
| Deep blue | `#0030A0` |
| Electric blue | `#0058D8` |
| Bright blue | `#0066E8` |
| Cyan | `#00B8F8` |
| Africa green | `#008000` |
| Lime green | `#A8F000` |
| Gold yellow | `#F8D800` |
| Navy ink | `#082B67` |
| White | `#FFFFFF` |

The repository uses the existing centralized semantic-token architecture. Light is the deterministic default; dark is an explicit user-selected theme. The supplied theme contract also defines semantic roles for interactive primary, information, community, growth, sustainability, text and surface use. The circular TITech logo remains the primary mark.

## Fresh audit result

`npm run audit:theme` — **PASS**.

- 25 theme contract checks passed.
- 97 non-brand frontend CSS files scanned.
- 0 hard-coded official palette occurrences in those CSS files.
- 17 dashboard/theme contracts found; none missing.
- 35 stylesheets contain explicit dark-theme selectors under the TITech theme contract.
- The audit confirms the official palette reference image is present and hash-verified in the repository.

`npm run audit:organization` — **PASS**, 14 checks.

`npm run audit:contacts` — **PASS**, 9 checks across 391 frontend source/config files.

## Decision

No theme rewrite was justified by the source evidence. All existing dashboard CSS should continue using these canonical tokens. The audit is static; visual browser acceptance, contrast measurement per page, keyboard/focus review, mobile rendering and Arabic RTL rendering still require the supported frontend runtime and browser E2E.
