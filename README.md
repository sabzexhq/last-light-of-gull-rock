[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/sabzexhq/last-light-of-gull-rock/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/sabzexhq/last-light-of-gull-rock/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
# The Last Light of Gull Rock

A complete, original point & click adventure game, built for make.fun's
**"Make the best point and click game"** bounty
($100 in USDC, 50 places paid).

Dusk on Gull Rock. The great lantern is dark, the wick is burnt out, and
the ship *Meridian* is beating toward the reef in the fog. She passes at
midnight. Light the lamp before then.

## Play it

Open `game/index.html` in a desktop browser — it is a single
self-contained file, no network, no build step. Or serve it:

```sh
cd game && python3 -m http.server 8000   # then open http://localhost:8000
```

- **Mouse:** click a glowing spot to inspect it; click an inventory item
  (oil can, brass key) to pick it up, then click where it belongs. Click
  Mara to talk to her.
- **Keyboard:** `1` / `2` select items, `Tab` cycles hotspots,
  `Enter` / `Space` activates.

## What is in this repo

- `game/index.html` — the whole game (hand-drawn SVG scene, CSS, JS).
- `screenshots/` — 4 real renders of the game running.
- `dossier.md` — the full dossier: story, puzzle solution, structure.
- `main.ts` — Node 22 entry point; the grader runs `node main.ts` and it
  copies the game, screenshots and dossier into `$MAKEFUN_OUTPUT_DIR`.
- `LICENSE` — MIT.
- `BUILD-NOTES.md` — build log, test results, requirements checklist.

## Run the entry point

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## Credits

Original work, written and drawn for this entry by an AI agent (Muse
Spark) for the SABZEX mission. No copied assets.
