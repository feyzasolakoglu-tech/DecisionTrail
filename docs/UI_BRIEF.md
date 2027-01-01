# DecisionTrail — UI Direction (Stage 00)

## Feel

**Soft Editorial**: modern personal journal meets calm productivity app. Beautiful and atmospheric, not corporate, not futuristic AI dashboard, not a game, not visually crowded.

## Proposed palette (adjust if needed after first prototype)

- Canvas: `#F7F5F1` (warm off-white)
- Main text: `#292B34` (soft charcoal)
- Accent: `#9B8AB8` (muted lavender)
- Secondary accent: `#B9C5B3` (sage)
- Surfaces: `#FFFFFF`

Typography: clean legible UI font; restrained editorial-style headings. Use freely available/system fonts only; do not require paid font licenses.

## Key layout

### Home

- Brand / small greeting
- One clear primary button: **+ New Decision**
- Compact summary: Active, Review Due, Reviewed
- 3–5 recent decision cards; hide analytics if no data

### New Decision

- Guided steps, not one huge form:
  1. What are you deciding?
  2. What are your options?
  3. Compare (pros/cons + optional scoring)
  4. Choose and record expectations
- Save Draft visible and easy to understand

### History

- Simple list or cards, filter by status/category
- Click one to open decision details / outcome review

### Insights

- Meaningful summaries with plain-language explanations
- Empty state until enough data exists
- Avoid charts that merely decorate the screen

## UX guardrails

- Only four primary navigation destinations: Home, New, History, Insights.
- No nested labyrinth of settings, menus, or optional feature panels.
- Progressive disclosure: show advanced scoring only when asked.
- Clear information hierarchy and generous spacing.
- Quiet states, helpful error messages, keyboard-friendly forms.
- Explicit support for Turkish characters and multiline text.
- Screen sizes: desktop laptop first. No mobile-first obligation.
- Avoid gratuitous animation or heavy third-party dependencies.

## Design deliverable at Stage 00

A coherent first **visual proposal** showing Home and the New Decision flow, using mock data only. It should be clearly labeled as a prototype, not a functional product. No real backend or paid service yet.

## C core compatibility

The UI implementation language is flexible. Do not modify the product into a JavaScript-only backend. Integration with the C core will be validated separately in Stage 01 using a small local proof of concept. Prefer a small explicit interface; do not design a sprawling cross-process architecture upfront.
