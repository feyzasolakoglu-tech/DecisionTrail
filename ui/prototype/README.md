# DecisionTrail — Stage 00, approved design with refinements

Open `index.html` in Edge or Chrome. No install, no server, no network. Nothing is saved;
an unfinished draft is kept while the window stays open.

## Design
- Two-page spread on wide windows: the question on the left, your trail on the right.
- One signature: the fork. Each entry shows the path taken and the one not taken.
  While you create a decision, the same fork draws itself beside the form.
- Newsreader (serif) and Instrument Sans (controls), both bundled, SIL OFL.
- Motion only where something changes; off when the system asks for reduced motion.

## Flow
Karar > Seçenekler > Değerlendir > Seç. Needed: a title, two options (up to five), one choice.
Review date defaults to "Hatırlatma yok". A date is only recorded; there are no notifications.
"Karşılaştırmadan seç" skips the evaluation step.

## Comparison
Priorities with "Az önemli / Önemli / Çok önemli", then how well each option fits.
A plain Turkish summary comes first; percentages are behind "Sayılarla bak".
Weights are 1–3, fit is 0–2, percent = weighted fit / highest possible.

## Data model and C integration
The shape of a saved decision is documented at the top of `scripts/model.js`.
It is kept in memory only, in `state.decisions`.

- `MAX_OPTIONS = 5`, as in the C core.
- A C `char[n]` holds n - 1 bytes. Turkish letters such as ç, ğ, ı, ö, ş, ü, İ take 2 bytes in UTF-8.
- Put the real array sizes in `C_FIELD_SIZES`. It is empty now, so nothing is limited.
  Once set, an oversized field blocks saving with a message. Text is never cut.
- Ids are JavaScript counters. Map them to whatever the C core uses.
- The C core must also check sizes itself, without cutting in the middle of a character.

## Files
    index.html
    styles/   tokens.css, layout.css, home.css, flow.css
    scripts/  dom.js, model.js (data model), sample-data.js, core-mock.js (seam for the C core),
              fork.js, home.js, new-decision.js, app.js
    fonts/

## Not in this stage
History, Insights, decision details, outcome review, saving to disk, Electron, C core.
