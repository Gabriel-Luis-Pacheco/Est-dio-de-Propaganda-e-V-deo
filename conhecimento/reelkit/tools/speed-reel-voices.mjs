// Acelera as vozes dos Reels de 01/12 (atempo mantém o tom). Originais em audio/voices/final/_slow/.
// Uso: node v8-publica/tools/speed-reel-voices.mjs [--tempo 1.18]
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { readdirSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, '..', 'audio', 'voices', 'final'), bak = path.join(dir, '_slow');
const i = process.argv.indexOf('--tempo'); const tempo = i > 0 ? +process.argv[i + 1] : 1.18;
mkdirSync(bak, { recursive: true });
let n = 0;
for (const f of readdirSync(dir)) {
  if (!/^r[1-6][A-Za-z]+\d*\.wav$/.test(f) || /f\.wav$/.test(f)) continue;
  const src = path.join(bak, f);
  if (!existsSync(src)) copyFileSync(path.join(dir, f), src); // sempre parte do original lento
  const r = spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-i', src, '-af', `atempo=${tempo}`, '-ar', '48000', '-ac', '1', path.join(dir, f)]);
  if (r.status !== 0) throw new Error(f + ' falhou: ' + r.stderr);
  n++;
}
console.log(`acelerados: ${n} (tempo ${tempo})`);
