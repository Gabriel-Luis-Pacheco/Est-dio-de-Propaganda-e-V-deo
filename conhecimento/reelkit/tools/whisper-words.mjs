// Tempos de palavra reais (Whisper, ~US$ 0,006/min): node --env-file=../.env v8-publica/tools/whisper-words.mjs prompt arquivo.wav [...]
// Grava <arquivo>.w.json = [{w, t, e}]. Serve para alinhar legenda/escada com a voz sem estimar por sílaba.
import { readFile, writeFile } from 'node:fs/promises';
const [prompt, ...files] = process.argv.slice(2);
const key = process.env.OPENAI_API_KEY; if (!key) { console.error('OPENAI_API_KEY ausente'); process.exit(2); }
for (const file of files) {
  const form = new FormData();
  form.append('file', new Blob([await readFile(file)], { type: 'audio/wav' }), file.split(/[\/]/).pop());
  form.append('model', 'whisper-1'); form.append('response_format', 'verbose_json'); form.append('timestamp_granularities[]', 'word'); form.append('prompt', prompt);
  const r = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${key}` }, body: form });
  if (!r.ok) throw new Error(`${file}: ${r.status} ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const words = (j.words || []).map((w) => ({ w: w.word, t: +w.start.toFixed(3), e: +w.end.toFixed(3) }));
  await writeFile(file.replace(/\.wav$/, '.w.json'), JSON.stringify(words));
  console.log(file.split(/[\/]/).pop(), words.map((w) => `${w.w}@${w.t}`).join(' '));
}
