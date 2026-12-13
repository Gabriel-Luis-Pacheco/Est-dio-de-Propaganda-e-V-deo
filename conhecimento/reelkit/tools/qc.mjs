// QC objetivo de um MP4 entregue (não julga arte): duração, resolução, FPS, codecs,
// pix_fmt e cor, canais e taxa do áudio, loudness integrada e pico verdadeiro DEPOIS do
// AAC (EBU R128), trechos pretos/congelados/silenciosos, peso e SHA-256.
//   node v8-publica/tools/qc.mjs entrega/v8-publica/V8_PUBLICA_MASTER_16x9.mp4 [...]
//   → imprime e grava <arquivo>.qc.json ao lado de review/qc/
import ffmpegPath from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const lv = path.resolve(here, '..', '..');
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const outDir = path.join(here, '..', 'review', 'qc');
await mkdir(outDir, { recursive: true });
const run = (bin, a) => spawnSync(bin, a, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const results = [];
for (const rel of files) {
  const file = path.resolve(lv, rel);
  const probe = JSON.parse(run(ffprobe.path, ['-v', 'error', '-show_entries', 'format=duration,size,bit_rate:stream=index,codec_type,codec_name,profile,width,height,r_frame_rate,avg_frame_rate,pix_fmt,color_primaries,color_transfer,color_space,color_range,sample_rate,channels,bit_rate,nb_frames', '-of', 'json', file]).stdout);
  const v = probe.streams.find((s) => s.codec_type === 'video'), a = probe.streams.find((s) => s.codec_type === 'audio');
  const loud = run(ffmpegPath, ['-hide_banner', '-nostats', '-i', file, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr;
  const I = +([...loud.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()?.[1] ?? NaN), TP = +([...loud.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].pop()?.[1] ?? NaN), LRA = +([...loud.matchAll(/LRA:\s+(-?[\d.]+) LU/g)].pop()?.[1] ?? NaN);
  const sig = run(ffmpegPath, ['-hide_banner', '-nostats', '-i', file, '-vf', 'blackdetect=d=0.25:pix_th=0.06,freezedetect=n=0.0015:d=1.2', '-af', 'silencedetect=n=-50dB:d=0.8', '-f', 'null', '-']).stderr;
  const black = [...sig.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const freeze = [...sig.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const silence = [...sig.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const sha = createHash('sha256').update(await readFile(file)).digest('hex');
  const size = (await stat(file)).size;
  const fr = v?.avg_frame_rate?.split('/').map(Number);
  const r = {
    file: path.relative(lv, file).replace(/\\/g, '/'), sha256: sha, bytes: size, mb: +(size / 1e6).toFixed(2),
    duration: +(+probe.format.duration).toFixed(3), video: v && { codec: v.codec_name, profile: v.profile, width: v.width, height: v.height, fps: fr ? +(fr[0] / fr[1]).toFixed(3) : null, pix_fmt: v.pix_fmt, color: [v.color_primaries, v.color_transfer, v.color_space, v.color_range].join('/'), frames: +v.nb_frames || null },
    audio: a ? { codec: a.codec_name, sample_rate: +a.sample_rate, channels: a.channels, bit_rate: +a.bit_rate || null } : null,
    loudness: { integrated_lufs: I, true_peak_dbtp: TP, lra: LRA },
    signal: { black, freeze, silence, note: 'Alertas para revisão humana: hold, fade e silêncio podem ser intencionais.' },
    checks: {
      h264_yuv420p: v?.codec_name === 'h264' && v?.pix_fmt === 'yuv420p',
      bt709: v?.color_primaries === 'bt709' && v?.color_space === 'bt709',
      aac_stereo_48k: a?.codec_name === 'aac' && a?.channels === 2 && +a?.sample_rate === 48000,
      loudness_target: I >= -16.5 && I <= -13.5, true_peak_ok: TP <= -1.0,
    },
  };
  results.push(r);
  await writeFile(path.join(outDir, `${path.basename(file)}.qc.json`), JSON.stringify(r, null, 1));
  const ok = Object.entries(r.checks).map(([k, x]) => `${x ? 'PASS' : 'FAIL'} ${k}`).join(' · ');
  console.log(`${r.file}\n  ${r.duration}s ${r.video?.width}x${r.video?.height} ${r.video?.fps}fps ${r.video?.codec}/${r.video?.pix_fmt} ${r.video?.color} · ${r.audio?.codec} ${r.audio?.channels}ch ${r.audio?.sample_rate} · ${I} LUFS ${TP} dBTP LRA ${LRA} · ${r.mb} MB\n  ${ok}\n  preto ${JSON.stringify(black)} congelado ${JSON.stringify(freeze)} silêncio ${JSON.stringify(silence)}`);
}
if (process.argv.includes('--json')) console.log(JSON.stringify(results, null, 1));
