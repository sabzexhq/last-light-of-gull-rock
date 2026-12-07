# Dossier — The Last Light of Gull Rock

A complete, original point & click adventure game. Built for make.fun's
"Make the best point and click game" bounty
(best-point-and-click-game-20261206-2000). Everything in it — art, story,
names, sounds (there are none; the game is silent by design) — is original
work, drawn and written for this entry. No assets were copied from any
commercial game.

## The game in one paragraph

Dusk on Gull Rock, a lighthouse islet off a fog-bound coast. Mara, the
keeper, has kept the light for thirty years — but tonight the great lantern
is dark, the wick is burnt out, and the ship *Meridian* is beating toward
the reef in the fog. She passes at midnight. The player must light the lamp
before then: find the spare wick in the locked sea chest, oil the lamp, and
bring the light back.

## What the brief asked for, and where it is

| Brief requirement | Where it is in the game |
|---|---|
| Painted scene with a character | The whole scene is hand-drawn inline SVG with a painted grain finish: dusk sky, moonlit sea, lighthouse, cottage, rocks. Mara the keeper stands by the cottage door in her yellow oilskin coat, holding a hand lantern. |
| Three hotspots that look usable | The great lantern (top of the tower), the old sea chest (by the cottage), the brass telescope (cliff edge). Each has a pulsing gold ring and a sparkle on hover/focus, plus a label. |
| A dialogue line | Click Mara and she speaks — three rotating lines, e.g. "The lamp must burn tonight, or the Meridian will strike the rocks." Every hotspot also answers in her voice. |
| Inventory strip with two objects | Bottom strip ("Satchel"): an **oil can** and a **brass key**. Click to pick up, click again to put down; the selected item glows. |
| 3–4 screenshots | `screenshots/shot-1.png` … `shot-4.png`: real renders of the game running in headless Chrome (see BUILD-NOTES.md for how they were taken). |
| Runs offline in a desktop browser from its own files | `game/index.html` is a single self-contained file: no network requests, no external assets, no build step. Open it in Chrome and play. |

## How to play

- **Mouse:** click a glowing spot to inspect it; click an inventory item to
  pick it up, then click where it belongs. Click Mara to talk to her.
- **Keyboard:** `1` / `2` select the oil can / brass key; `Tab` cycles the
  hotspots and Mara; `Enter` / `Space` activates the focused one.
- **Goal:** light the great lantern before midnight.

## The puzzle (solution)

1. **Look through the telescope** — Mara spots the *Meridian* on the
   horizon. This sets the stakes (and the ship appears in the scene).
2. **Open the sea chest** — it is locked. Select the **brass key**, then
   click the chest: inside is a spare wick, which Mara fits into the lamp.
3. **Oil the lamp** — select the **oil can**, then click the great lantern.
   The lamp catches, the beam sweeps the water, and the *Meridian* turns
   away from the rocks. Win screen shows time and click count; "play again"
   resets the game.

Wrong combinations are answered, not ignored: oiling the lamp before the
wick is fitted, or clicking the locked chest without the key, each gets a
line of dialogue that points the player at the next step. There is no way
to get stuck: every failed action explains what is missing.

## Structure

- `game/index.html` — the whole game: SVG scene, CSS, and JS in one file.
- `main.ts` — Node 22 entry point the grader runs; copies `game/`,
  `screenshots/`, `dossier.md`, `README.md`, `LICENSE` into
  `$MAKEFUN_OUTPUT_DIR` (or `./out` locally) and writes `manifest.json`
  with SHA-256 hashes. Deterministic, no network, exits 0.
- `screenshots/` — 4 real renders, 1280×720.
- `LICENSE` — MIT (SPDX line included).
- `.makefun/owner.json` — names the mission's Solana payout wallet.
- `BUILD-NOTES.md` — what was built, how it was tested, the requirements
  checklist, and the blockers for submission.

## Running it

```sh
# Play it (any static server, or open the file directly):
open game/index.html            # or: npx serve game / python3 -m http.server
# Run the grader entry point the way the grader does:
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## Testing done

Play-tested end-to-end in headless Chrome via CDP: every hotspot, every
inventory combination (including the wrong ones), the win path, and play
again. `main.ts` was run twice into separate output directories and the
outputs compared byte-for-byte (deterministic). Full command log and
results: `BUILD-NOTES.md`.
