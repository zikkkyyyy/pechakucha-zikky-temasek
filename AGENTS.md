# Notes for coding agents

- Deck CSS and presentation logic live in `index.html` (one IIFE script). The shared note editor and user-saved note overrides live in `note-editor.js` and `speaker-notes-overrides.js`. Engine: `SLIDE_MS=20000`, `HOLD_MS=2000` (arrow before page turn); `HOOKS[slideId]` run on slide entry; popups via `POPS`/`openPop` do NOT pause the timer.
- Timed pages must stay exactly 20 (counter "NN / 20"); appendix and Thank-you are untimed. Each timed slide note <= ~48 English words.
- No real internal numbers, bank/project names or people names. Light theme, soft palette (navy #14233A, teal #3F8F96, amber #E58A00, sky #1F8FE0, slate #5B6B82).
- After edits run: extract the script and `node --check` it, then open `index.html` and click through.
- `notes/index.html` embeds `var D=[...]`; regenerate it from the slides' `data-notes*` when notes change.
- `speaker-notes-overrides.js` contains user edits keyed by slide ID and part (for example `s-snap:2`, or `s-cover:1`) and takes precedence in both note views. Preserve unrelated overrides. When intentionally revising an overridden note, update that override as well as the base note so the new text is visible. Offline exports must include the editor, overrides, and saved note text in the PDF.
