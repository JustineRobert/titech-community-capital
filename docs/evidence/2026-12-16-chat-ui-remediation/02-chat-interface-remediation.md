# 02 — TITechChat interface remediation

## Before

The active route in `frontend/src/routes/AppRoutes.jsx` resolves to `frontend/src/pages/TITechChat.jsx`. Its page shell used class `titech-chat` only, but semantic tokens were scoped by `.titech-chat-page`. The routed page had a toolbar, warning/error regions, a workspace with sidebar/detail panes and a footer; the stylesheet styled a legacy `.titech-chat` as a two-column grid and did not define most active `titech-chat__...` selectors. The actual two-pane structure therefore belonged on `.titech-chat__workspace`, not the outer page shell.

## Applied

1. Added `.titech-chat-page` to all three active JSX render roots (availability-checking, unavailable and normal workspace).
2. Changed `.titech-chat` to a vertical flex shell so toolbar, errors, workspace and footer compose in document order.
3. Added a two-column master/detail grid to `.titech-chat__workspace`.
4. Added style coverage for every BEM class found in active `TITechChat.jsx` (34 distinct class identifiers at the time of audit).
5. Added responsive single-pane behavior below 680px using the existing `--hidden` and `--visible` state classes.
6. Used existing semantic variables such as `--chat-surface`, `--chat-text`, `--chat-border`, `--chat-primary` and their TITech global semantic sources; no new official palette or unrelated brand hex values were introduced.
7. Kept explicit `data-theme="dark"` selectors and provided keyboard focus, reduced-motion and forced-colour behavior.
8. Preserved the existing conversation list/detail components, Redux state/actions, canonical API client and backend availability policy.
9. Kept private attachments and group messaging disabled; this UI styling change does not claim to satisfy security or operational release gates.

## Test-fixture maintenance

The existing readiness unit test fixture was stale: its “complete evidence profile” omitted `fetchChatAvailability()` in the dashboard source string even though the gate explicitly requires the dashboard to call the canonical status service. The fixture now models that existing transport behavior. The static production gate logic was not relaxed.
