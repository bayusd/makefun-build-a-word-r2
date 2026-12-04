// BUILD A WORD: HURUF EMAS — hand-in program (Node 22, standard library only).
// The game itself is the static site under game/ (open game/index.html in a desktop browser,
// no install, no network). This program hands the entry in: it copies game/ and screenshots/
// from beside this file into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly the files this repository ships.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's caps: the dossier text cap shapes the bytes; the rest refuse an entry the
// scorer would refuse (over 4 screenshots, one over 256 KiB, game/ over its file, byte
// or path caps), so a local run fails exactly where the grader would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('main.ts: game/ and screenshots/ copied, dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from the entrant, so name the refusal here, where a
  // local run can still be read and fixed before submitting.
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
