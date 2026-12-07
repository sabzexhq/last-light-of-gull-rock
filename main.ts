// The Last Light of Gull Rock — make.fun entry program (Node 22, standard library only).
//
// The game lives in game/ beside this file: plain static files a desktop
// browser loads offline (game/index.html, no libraries, no network request).
// This program hands it in: it copies game/ and screenshots/ to /output and
// writes /output/dossier.json, the summary the judge reads, with the
// vendored make.fun library (vendor/makefun-game.ts, copied unchanged).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The entry's own checks: the playable file must exist, and the fog bell step
// must be present in it — the game is unwinnable without the bell's hotspot.
const entryHtml = join(here, 'game', 'index.html');
if (!existsSync(entryHtml)) throw new Error('game/index.html is missing');
const entryText = readFileSync(entryHtml, 'utf8');
if (!entryText.includes('data-hotspot="bell"')) throw new Error('game/index.html has no fog bell hotspot');
if (!entryText.includes('id="fogbell"')) throw new Error('game/index.html has no fog bell artwork');
console.log('entry ready: game/index.html (' + entryText.length + ' bytes, bell step present)');

// The scorer's own caps (from the kit's gate): only text_max_bytes shapes the
// dossier's bytes; the others refuse an entry the scorer would refuse — more
// than 4 screenshots or one over 256 KiB; more than 993 files in game/ or
// 48 MiB of game files in all; or a path under game/ over 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; the message names the path and
  // the cap it is over. The grader keeps a run's output from you, so a local
  // run (MAKEFUN_OUTPUT_DIR=out node main.ts) is where you read this first.
  console.error('dossier refused: ' + err.message);
  process.exitCode = 1;
}
