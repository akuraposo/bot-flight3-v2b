// EMBER POST: Dawn Over the Caldera — entry builder for make.fun
// bounty best-flight-game-20261220-1200.
//
// `node main.ts` assembles the submission bundle:
//   <output>/game/index.html    the whole game, one self-contained file
//   <output>/screenshots/*.jpg  the four 1280x720 shots, cover first
//   <output>/dossier.json       built by the vendored make.fun library
//
// Output goes to $MAKEFUN_OUTPUT_DIR when set, else /output, matching
// how the scorer invokes entries. Everything is read from this repo
// checkout, so a fresh clone rebuilds the identical bundle.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const SHOT_FILES = ['1-cover.jpg', '2-title.jpg', '3-runway.jpg', '4-win.jpg'];

function fail(message: string): never {
  console.error(`ember-post build: ${message}`);
  process.exit(1);
}

function stageBundle(): void {
  mkdirSync(outputDir, { recursive: true });
  const gameSrc = join(repoRoot, 'game');
  if (!existsSync(gameSrc)) fail(`missing input: ${gameSrc}`);
  cpSync(gameSrc, join(outputDir, 'game'), { recursive: true });

  const shotsOut = join(outputDir, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  for (const name of SHOT_FILES) {
    const src = join(repoRoot, 'screenshots', name);
    if (!existsSync(src)) fail(`missing screenshot: ${name}`);
    cpSync(src, join(shotsOut, name));
  }
  const staged = readdirSync(shotsOut).sort();
  if (staged.join(',') !== [...SHOT_FILES].sort().join(',')) {
    fail(`unexpected screenshots staged: ${staged.join(', ')}`);
  }
}

// Caps mirror the bounty gate: dossier text budget, at most four
// screenshots of at most 256 KiB each, generous game-tree limits.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function main(): void {
  stageBundle();
  const dossier = buildDossier(outputDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `ember-post: staged game + ${SHOT_FILES.length} screenshots, ` +
      `dossier.json ${dossier.byteLength} bytes -> ${outputDir}`,
  );
}

main();
