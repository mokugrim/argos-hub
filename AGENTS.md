# Working on Argos

If the person wants to **install, update or use** Argos, follow [skills/install-argos/SKILL.md](skills/install-argos/SKILL.md). The rest of this file is for changing the code.

## Layout

- `app/` is the whole app: plain HTML, CSS and JavaScript. No build step, no framework. Keep it that way.
- The app talks to its host only through `window.claude.use(name)`. In Claude the platform provides it. `local/local.js` and `demo/demo.js` provide the same calls elsewhere, so a new call in the app needs a new stand-in there.
- `extension/` is also inside the app as a zip. Run `python3 scripts/pack_extension.py` after you change it.
- `docs/data.md` describes every record. People already have data in this shape: add fields, never rename or remove them.

## Names

Argos was first written in Portuguese, so many names in the code still are. Files: `mascara` mask, `fundo` background, `olhos` eyes, `vida` animations, `inclina` phone tilt, `tema` theme, `tema-fixo` the default theme, `icone` icon. New code and all comments are in English. So is everything a person reads.

## Before you finish

1. `python3 scripts/build_demo.py`, serve `build/demo` and open the page you changed, on a wide screen and at 390 px, by day and by night (the look menu can force either).
2. Open `#new` and save an item, a note and a task. Agents depend on those labels and on the `OK` and `ERROR` lines.
3. Nothing that anyone typed reaches the page as markup: use `esc()`, `safeUrl()`, `safeImg()` and DOMPurify, as the code around you does.
4. With "reduce motion" on, nothing animates.

Never write to `visual/` or `visuais/` in someone's database when you update their Argos. They hold the look that person chose.
