// Folha de contato de um MP4 ENTREGUE (não do animatic): um quadro a cada N segundos,
// decodificado pelo FFmpeg do próprio arquivo final, com o timecode (mm:ss.ff a 30 q/s)
// em cada quadro. Também extrai o pôster no tempo pedido.
//   node v8-publica/tools/contact-sheet.mjs entrega/v8-publica/V8_PUBLICA_MASTER_16x9.mp4 [--every 1.5] [--poster 2.6 --poster-out caminho.jpg]
// → <arquivo>.contato.jpg ao lado do MP4 (ou --out)
import ffmpegPath from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';
import sharp from 'sharp';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const file = path.resolve(args.find((a, i) => !a.startsWith('--') && !['--every', '--out', '--poster', '--poster-out', '--cols'].includes(args[i - 1])));
const probe = JSON.parse(spawnSync(ffprobe.path, ['-v', 'error', '-show_entries', 'format=duration:stream=width,height,r_frame_rate', '-select_streams', 'v:0', '-of', 'json', file], { encoding: 'utf8' }).stdout);
const dur = +probe.format.duration, { width: W, height: H } = probe.streams[0];
const [fn, fd] = probe.streams[0].r_frame_rate.split('/').map(Number), fps = fn / (fd || 1);
const tall = H > W, every = +opt('--every', tall ? 1.0 : 1.5), cols = +opt('--cols', tall ? 8 : 5);
const tw = tall ? 216 : 384, th = Math.round(tw * H / W), bar = 24;
const tmp = await mkdtemp(path.join(os.tmpdir(), 'v8p-sheet-'));
const times = []; for (let t = 0; t < dur - 0.02; t += every) times.push(+t.toFixed(3));
times.push(+(dur - 2 / fps).toFixed(3));
const tc = (t) => { const f = Math.round(t * fps), s = Math.floor(f / fps); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}.${String(f % Math.round(fps)).padStart(2, '0')}`; };
// a duração do contêiner inclui o fim do áudio: perto do fim, recua até haver quadro de vídeo
const grab = (t, png) => { for (let k = 0; k < 4; k++) { spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(Math.max(0, t - k * 0.1)), '-i', file, '-frames:v', '1', png]); if (existsSync(png)) return Math.max(0, t - k * 0.1); } return null; };
const tiles = [];
for (const [i, t0] of times.entries()) {
  const png = path.join(tmp, `${String(i).padStart(3, '0')}.png`);
  const t = grab(t0, png);
  if (t == null) { console.warn(`sem quadro em ${t0} s`); continue; }
  const img = await sharp(png).resize(tw, th).toBuffer();
  const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + bar);
  tiles.push({ input: img, left: x, top: y + bar });
  tiles.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${bar}"><rect width="100%" height="100%" fill="#14241c"/><text x="7" y="17" font-family="Consolas, monospace" font-size="14" fill="#fffdf7">${tc(t)}</text></svg>`), left: x, top: y });
}
const rows = Math.ceil(times.length / cols);
const out = path.resolve(opt('--out', file.replace(/\.mp4$/i, '.contato.jpg')));
await mkdir(path.dirname(out), { recursive: true });
await sharp({ create: { width: cols * tw, height: rows * (th + bar), channels: 3, background: '#14241c' } }).composite(tiles).jpeg({ quality: 84 }).toFile(out);
console.log(`folha: ${out} (${times.length} quadros, a cada ${every} s, ${dur.toFixed(2)} s)`);
const posterAt = opt('--poster', null);
if (posterAt != null) {
  const pOut = path.resolve(opt('--poster-out', file.replace(/\.mp4$/i, '.poster.jpg')));
  await mkdir(path.dirname(pOut), { recursive: true });
  const png = path.join(tmp, 'poster.png');
  if (grab(+posterAt, png) == null) throw new Error(`sem quadro para o pôster em ${posterAt} s`);
  await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(pOut);
  console.log(`pôster: ${pOut} (${tc(+posterAt)})`);
}
await rm(tmp, { recursive: true, force: true });
