// Anúncios A/B/C: gancho próprio (0–H) + o MESMO corpo (H–fim), byte a byte. O corpo é
// renderizado uma única vez (adA, de H ao fim) e a trilha do corpo também vem do adA;
// só os primeiros H segundos de imagem e som mudam entre as variantes.
//
//   node v8-publica/tools/render.mjs --cut adA --format 9x16 --fps 30 --to 4     (gancho A)
//   node v8-publica/tools/render.mjs --cut adB --format 9x16 --fps 30 --to 4     (gancho B)
//   node v8-publica/tools/render.mjs --cut adC --format 9x16 --fps 30 --to 4     (gancho C)
//   node v8-publica/tools/render.mjs --cut adA --format 9x16 --fps 30 --from 4   (corpo)
//   node v8-publica/audio/score.mjs --cut adA|adB|adC
//   node v8-publica/tools/build-ads.mjs [--fps 30] [--draft]
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..'), lv = path.resolve(root, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const draft = args.includes('--draft');
const fps = +opt('--fps', 30), H = +opt('--hook', 4), format = '9x16';
const cacheRoot = process.env.V8P_CACHE || path.join(os.tmpdir(), 'batatalk-v8p');
async function latest(cut, tag) {
  const prefix = `${cut}-${format}-${fps}${draft ? '-draft' : ''}${tag}-`;
  const dirs = (await readdir(cacheRoot)).filter((d) => d.startsWith(prefix) && /^[0-9a-f]{12}$/.test(d.slice(prefix.length)) && existsSync(path.join(cacheRoot, d, 'done.json')));
  if (!dirs.length) throw new Error(`sem render completo: ${prefix}*`);
  // o que terminou por último (o nome da pasta é um hash: ordem alfabética não diz nada)
  const all = await Promise.all(dirs.map(async (d) => ({ d, done: JSON.parse(await readFile(path.join(cacheRoot, d, 'done.json'), 'utf8')) })));
  const { d, done } = all.sort((a, b) => b.done.finished.localeCompare(a.done.finished))[0];
  return { dir: d, video: done.video, job: JSON.parse(await readFile(path.join(cacheRoot, d, 'job.json'), 'utf8')) };
}
const hookTag = `-w0.00_${H.toFixed(2)}`, bodyTag = `-w${H.toFixed(2)}_end`;
const body = await latest('adA', bodyTag);
// --hooks ttA2,ttB3…: variantes do TikTok (mesmo corpo do adA) → entrega/v8-publica/tiktok/V8_TIKTOK_<A2>_9x16.mp4
const hooks = opt('--hooks', 'adA,adB,adC').split(',');
for (const cut of hooks) {
  const tt = cut.startsWith('tt');
  const outDir = path.join(lv, 'entrega', 'v8-publica', ...(tt ? ['tiktok'] : []));
  await mkdir(outDir, { recursive: true });
  const v = cut.slice(2);   // adA → A, ttB3 → B3
  const hook = await latest(cut, hookTag);
  const hookMix = path.join(root, 'audio', 'out', cut, 'mix.wav'), bodyMix = path.join(root, 'audio', 'out', 'adA', 'mix.wav');
  const total = (hook.job.duration + body.job.duration).toFixed(3);
  const out = path.join(outDir, `${draft ? 'DRAFT_' : ''}${tt ? `V8_TIKTOK_${v}` : `V8_PUBLICA_AD_${v}`}_9x16.mp4`);
  const fc = [
    '[0:v][1:v]concat=n=2:v=1:a=0,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]',
    `[2:a]atrim=0:${(H + 0.03).toFixed(3)},asetpts=PTS-STARTPTS[ha]`,
    `[3:a]atrim=${(H - 0.0).toFixed(3)},asetpts=PTS-STARTPTS[ba]`,
    '[ha][ba]acrossfade=d=0.03:c1=tri:c2=tri[a]',
  ].join(';');
  const r = spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', hook.video, '-i', body.video, '-i', hookMix, '-i', bodyMix,
    '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-t', total,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '17', '-g', String(fps * 2), '-tune', 'animation',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart',
    '-metadata', `title=BataTalk V8 pública — anúncio ${v} (gancho ${v} + corpo comum)`, '-metadata', `comment=gancho ${hook.job.hash} corpo ${body.job.hash}`, out], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status || 1);
  console.log(`ok: ${path.relative(lv, out)} (${total} s = gancho ${hook.job.duration.toFixed(2)} + corpo ${body.job.duration.toFixed(2)})`);
}
