# hitfx.js: attack impact effects (Iylia approved 2026-11-30, no screen shake)

Visual only. It changes no damage, timing, AI or save data. It wraps `Game.prototype.damage`, `paintUnit`, `unitSprite`, `drawArrow` and `render`.

The effects are wind-up and lunge, per-unit hit-stop, slash and thrust streaks, arrow and bullet streaks, sparks and knock-back.

- Only hits on screen are queued (at most 300).
- Sparks are capped at 150 and slashes at 60.
- `HITFX.FX.on = 0` turns everything off. Each effect also has its own flag.
- `HITFX.reset()` clears the effect state.
- The module guards itself with `window.HITFX`, so loading it twice does nothing.

## Wiring (Game development hub)

- **Load it LAST on every page, after the mission or demo scripts.** Several pages replace `drawArrow`, `paintUnit` or `unitSprite` with their own versions. Those pages are:
  - ay-art, dv-art, km-art, mp-art, mj-art and mr-art (`drawArrow`)
  - m2-art, m3-art, ng-art, gauntlet and animals/pack.js (`paintUnit` / `unitSprite`)

  If hitfx loads before them, there is no crash, but the effects are lost on that page.
- **Suggested approach:** for the main game, put it as the final script before `</body>`. For the 14 other pages, inject it last in the rebuild step, for example next to `mission-save/inject.py`.

## Test (2026-11-30)

The test injected hitfx last into each repo page at 294e6bf and into the Hangs gauntlet page. Each run used a 390 px view with 4x CPU throttle, staged a 60 v 60 clash on screen, and ran 20 s.

- No page errors on any of the 15 pages, with or without effects. The sim kept running on all of them.
- The average fps cost is 0 to 4 fps. The slowest page is melaka-5 at about 37 to 41 fps either way, because the page is heavy on its own.

The harness is `fxtest.js`. Serve the repo on :8765 and run `node fxtest.js <page> <0|1>`. Use `OFF=25` for missions where the clash would hit the hero.
