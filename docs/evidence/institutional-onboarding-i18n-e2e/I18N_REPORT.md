# Localization report — 22 December 2026

- One provider/selector authority: `I18nProvider.jsx` / `LanguageSelector.jsx`.
- Mounts: Navbar desktop/mobile, Login, Register; Navbar is used by the route application shell.
- Enabled locales: English (`en`), Kiswahili (`sw`), French (`fr`), Arabic (`ar`).
- Structural validation: 41 checks PASS; 790/790 keys in each enabled locale.
- Focused locale/operating-journey/Platform Home: 44/44 PASS.
- Catalogue: 13 Ugandan language entries have metadata only and are not selectable.
- Browser locale is used on first visit when no explicit/account/device preference exists; explicit stored/account preference remains authoritative.
- `applyDocumentLocale` updates document language and direction; Arabic resolves RTL in source logic.

## Production gate: BLOCKED_HUMAN_REVIEW

- Target non-English entries awaiting approval: 2,370/2,370.
- Critical entries missing separate domain approval: 819.
- Legal entries missing legal review: 189.
- Qualified reviewer profiles: 0.
- English source bundle approval: PENDING.
- Arabic RTL visual acceptance: MISSING.
- Cross-locale browser E2E: MISSING.

Do not describe the translations as certified or the Arabic layout as visually verified. Keep all high-impact legal/financial disclosures on the canonical reviewed source language until qualified review is complete.
