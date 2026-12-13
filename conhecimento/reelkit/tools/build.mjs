// Empacota um corte renderizado: vídeo sem perdas (tools/render.mjs) + mix (audio/score.mjs)
// → MP4 H.264 High / yuv420p / BT.709 + AAC 48 kHz estéreo, com +faststart.
//
//   node v8-publica/tools/build.mjs --cut master --format 16x9 --out entrega/v8-publica/V8_PUBLICA_MASTER_16x9.mp4 [--draft] [--web]
//   --web: cópia para a landing (30 fps, CRF mais alto, áudio 128k) a partir do MESMO master.
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const lv = path.resolve(root, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const flag = (n) => args.includes(n);
const cut = opt('--cut', 'master'), format = opt('--format', '16x9');
const draft = flag('--draft'), web = flag('--web');
const fps = +opt('--fps', draft ? 30 : 60);
const out = path.resolve(lv, opt('--out', `entrega/v8-publica/${draft ? 'DRAFT_' : ''}V8_${cut}_${format}.mp4`));
const cacheRoot = process.env.V8P_CACHE || path.join(os.tmpdir(), 'batatalk-v8p');

// o render mais recente e COMPLETO deste corte/formato/fps (e recorte, se houver)
const winFrom = opt('--from', null) != null ? +opt('--from') : null, winTo = opt('--to', null) != null ? +opt('--to') : null;
const winTag = winFrom != null || winTo != null ? `-w${(winFrom ?? 0).toFixed(2)}_${winTo != null ? winTo.toFixed(2) : 'end'}` : '';
const prefix = `${cut}-${format}-${fps}${draft ? '-draft' : ''}${winTag}-`;
const dirs = (await readdir(cacheRoot)).filter((d) => d.startsWith(prefix) && /^[0-9a-f]{12}$/.test(d.slice(prefix.length)) && existsSync(path.join(cacheRoot, d, 'done.json')));
if (!dirs.length) { console.error(`nenhum render completo para ${prefix}*. Rode tools/render.mjs primeiro.`); process.exit(1); }
// o que terminou por último (o nome da pasta é um hash: ordem alfabética não diz nada)
const finished = await Promise.all(dirs.map(async (d) => ({ d, done: JSON.parse(await readFile(path.join(cacheRoot, d, 'done.json'), 'utf8')) })));
const pick = finished.sort((a, b) => b.done.finished.localeCompare(a.done.finished))[0];
const doneInfo = pick.done;
const jobInfo = JSON.parse(await readFile(path.join(cacheRoot, pick.d, 'job.json'), 'utf8'));
const video = doneInfo.video, audio = path.join(root, 'audio', 'out', cut, 'mix.wav');
if (!existsSync(audio)) { console.error('mix ausente:', audio); process.exit(1); }
await mkdir(path.dirname(out), { recursive: true });
const dur = jobInfo.duration.toFixed(3);
// RGB → YUV com a matriz BT.709 (o padrão do FFmpeg seria BT.601 e as cores desviariam da marca)
const vf = [web ? 'fps=30' : null, 'scale=out_color_matrix=bt709:out_range=tv', 'format=yuv420p'].filter(Boolean).join(',');
const x264 = web
  ? ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', format === '9x16' ? '24' : '23', '-maxrate', format === '9x16' ? '3.2M' : '3.6M', '-bufsize', '7M', '-g', '60', '-tune', 'animation']
  : ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '15', '-g', String(fps * 2), '-tune', 'animation'];
const audioOpts = web ? ['-c:a', 'aac', '-b:a', '128k'] : ['-c:a', 'aac', '-b:a', '256k'];
const audioSeek = jobInfo.from ? ['-ss', jobInfo.from.toFixed(4)] : [];
const r = spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', video, ...audioSeek, '-i', audio,
  '-map', '0:v:0', '-map', '1:a:0', '-t', dur, '-vf', vf, ...x264,
  '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
  ...audioOpts, '-ar', '48000', '-ac', '2', '-movflags', '+faststart', '-metadata', `title=BataTalk V8 pública — ${cut} ${format}`, '-metadata', `comment=render ${jobInfo.hash}${draft ? ' (rascunho)' : ''}`, out], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);
console.log(`ok: ${path.relative(lv, out)} ← ${pick.d}`);
