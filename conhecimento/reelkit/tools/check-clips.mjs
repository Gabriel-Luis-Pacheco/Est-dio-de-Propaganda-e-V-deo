// Confere cada trecho de voz do corte: recorta [a,b] do arquivo, transcreve (Whisper, sem prompt) e mostra o texto.
// node --env-file=../.env v8-publica/tools/check-clips.mjs numeros
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const cut = process.argv[2] || 'numeros', root = 'v8-publica';
const tl = JSON.parse(await readFile(`${root}/generated/timeline-${cut}.json`, 'utf8'));
await mkdir(`${root}/review/clips`, { recursive: true });
let i = 0;
for (const it of tl.audio.filter((x) => x.kind === 'voice')) {
  const out = `${root}/review/clips/${cut}_${String(i++).padStart(2, '0')}.wav`;
  spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', `${root}/${it.file}`, '-ss', String(it.clip[0]), '-to', String(it.clip[1]), '-ac', '1', '-ar', '16000', out]);
  const form = new FormData();
  form.append('file', new Blob([await readFile(out)], { type: 'audio/wav' }), path.basename(out));
  form.append('model', 'whisper-1'); form.append('language', 'pt');
  const r = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, body: form });
  const j = await r.json();
  console.log(`${String(i - 1).padStart(2)} ${it.start.toFixed(2)}–${it.off.toFixed(2)} (${(it.clip[1] - it.clip[0]).toFixed(2)}s)  “${(j.text || JSON.stringify(j)).trim()}”`);
}
