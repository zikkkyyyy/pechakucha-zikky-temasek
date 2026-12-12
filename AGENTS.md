# Notes for coding agents

- Single-file deck: all CSS/JS live in `index.html` (one IIFE script). Engine: `SLIDE_MS=20000`, `HOLD_MS=2000` (arrow before page turn); `HOOKS[slideId]` run on slide entry; popups via `POPS`/`openPop` do NOT pause the timer.
- Timed pages must stay exactly 20 (counter "NN / 20"); appendix and Thank-you are untimed. Each timed slide note <= ~48 English words.
- No real internal numbers, bank/project names or people names. Light theme, soft palette (navy #14233A, teal #3F8F96, amber #E58A00, sky #1F8FE0, slate #5B6B82).
- After edits run: extract the script and `node --check` it, then open `index.html` and click through.
- `notes/index.html` embeds `var D=[...]`; regenerate it from the slides' `data-notes*` when notes change.
