// Vozes da ElevenLabs (eleven_v3) para os Reels de 01/12/2026. Paga: só roda com autorização do dono
// (01/12: "usa as vozes do ElevenLabs que temos hoje"). A chave entra só por --env-file; nunca é impressa.
//   V8P_TTS_AUTORIZADO=1 node --env-file=../.env v8-publica/tools/voice-eleven.mjs [id …]
// Saída: audio/voices/final/<id>.wav (48 kHz mono) + takes/<id>_e<n>.mp3/.json (transcrição do Whisper).
// Cada tomada é transcrita; se o texto não bate, tenta de novo uma vez e, se errar de novo, guarda e avisa.
import ffmpegPath from 'ffmpeg-static';
import { spawn } from 'node:child_process';
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELEVEN, ELEVEN_VOICE } from '../audio/eleven-lines.mjs';

if (process.env.V8P_TTS_AUTORIZADO !== '1') { console.error('Parado: voz paga exige autorização (V8P_TTS_AUTORIZADO=1).'); process.exit(2); }
const KEY = process.env.ELEVENLABS_API_KEY, OAI = process.env.OPENAI_API_KEY;
if (!KEY) { console.error('ELEVENLABS_API_KEY ausente.'); process.exit(2); }
const here = path.dirname(fileURLToPath(import.meta.url));
const fin = path.join(here, '..', 'audio', 'voices', 'final'), takes = path.join(fin, 'takes');
await mkdir(takes, { recursive: true });
const run = (argv) => new Promise((res, rej) => { const p = spawn(ffmpegPath, argv, { stdio: ['ignore', 'ignore', 'pipe'] }); let e = ''; p.stderr.on('data', (d) => { e += d; }); p.on('close', (c) => (c ? rej(new Error(e.slice(-600))) : res())); });
const exists = (f) => access(f).then(() => true, () => false);
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
const sim = (a, b) => { const A = new Set(norm(a).split(' ')), B = norm(b).split(' '); if (!B.length) return 0; return B.filter((w) => A.has(w)).length / B.length; };
async function stt(file, lang) {
  if (!OAI) return null;
  const fd = new FormData();
  fd.append('file', new Blob([await readFile(file)]), path.basename(file)); fd.append('model', 'whisper-1'); fd.append('language', lang === 'en' ? 'en' : 'pt');
  const r = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${OAI}` }, body: fd });
  return r.ok ? (await r.json()).text : null;
}
const only = process.argv.slice(2), force = process.env.V8P_REDO === '1';
let chars = 0;
for (const [id, ln] of Object.entries(ELEVEN)) {
  if (only.length && !only.some((o) => id === o || (o.endsWith('*') && id.startsWith(o.slice(0, -1))))) continue;
  const out = path.join(fin, `${id}.wav`);
  if (!force && await exists(out)) { console.log(`já existe ${id}`); continue; }
  let best = null;
  for (let n = 1; n <= 2 && !(best && best.ok); n++) {
    const body = { text: ln.text, model_id: 'eleven_v3', language_code: ln.lang, voice_settings: { stability: 0.5, similarity_boost: 0.8 } };
    let r;
    for (let a = 1; a <= 4; a++) {
      r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ELEVEN_VOICE[ln.who]}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' }, body: JSON.stringify(body) });
      if (r.status === 429 || r.status >= 500) { await new Promise((z) => setTimeout(z, 1500 * a)); continue; }
      break;
    }
    if (!r.ok) { console.error(`${id}: ElevenLabs ${r.status} ${(await r.text()).slice(0, 300)}`); process.exit(3); }
    chars += ln.text.length;
    const mp3 = path.join(takes, `${id}_e${n}.mp3`);
    await writeFile(mp3, Buffer.from(await r.arrayBuffer()));
    const heard = await stt(mp3, ln.lang);
    const score = heard == null ? 1 : sim(heard, ln.say);
    await writeFile(mp3.replace(/\.mp3$/, '.json'), JSON.stringify({ voice: ln.who, text: ln.text, heard, score }, null, 1));
    const ok = score >= 0.6;
    console.log(`${ok ? 'take' : 'DIVERGE'} ${id}_e${n} (${score.toFixed(2)}) “${heard}”`);
    if (!best || score > best.score) best = { mp3, score, ok };
  }
  // silêncio de 60 ms no começo, 48 kHz mono
  await run(['-hide_banner', '-loglevel', 'error', '-y', '-i', best.mp3, '-af', 'adelay=60,aresample=48000', '-ac', '1', '-c:a', 'pcm_s16le', out]);
}
console.log(`caracteres enviados nesta rodada: ${chars}`);
