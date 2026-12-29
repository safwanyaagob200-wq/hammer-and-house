import { mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  mkdirSync(outDir, { recursive: true });
  for (const dir of ['game', 'screenshots']) {
    cpSync(join(here, dir), join(outDir, dir), { recursive: true });
  }
  const bytes = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), bytes);
  console.log('wrote ' + join(outDir, 'dossier.json'));
} catch (e) {
  console.error(e && e.message ? e.message : e);
  process.exit(1);
}
