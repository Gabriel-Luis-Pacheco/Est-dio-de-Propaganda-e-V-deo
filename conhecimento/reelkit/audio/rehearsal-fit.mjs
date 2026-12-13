// Áudio de ENSAIO com duração natural. As vozes locais do Windows falam 1,5–2,5× mais
// devagar que uma pessoa e param longamente em cada ponto; montar o filme por elas
// inflaria todos os cortes. Aqui cada fala de ensaio tem as pausas internas encurtadas e
// é acelerada (atempo, mantém a altura) até uma duração natural ESTIMADA (sílabas).
// Só vale para o ensaio: as vozes finais nunca são esticadas nem comprimidas para caber.
//   node v8-publica/audio/rehearsal-fit.mjs   → audio/voices/rehearsal-fit/*.wav
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { readFile, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readWav, analyze, medianF0, LINES } from './analyze-voices.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'voices', 'rehearsal'), dst = path.join(here, 'voices', 'rehearsal-fit');
await mkdir(dst, { recursive: true });
// duração falada natural (s), estimada para fala adulta calma: ~5–6 sílabas/s + pausa de pontuação
const TARGET = { soraAsk: 1.15, learnerToGo: 1.15, soraReact: 1.4, evelynAsk: 1.45, priyaAsk: 1.6, learnerThink: 2.2, learnerThinkShort: 0.95, tatoCalma: 1.55, tatoDesenrolo: 1.7, tatoBora: 0.95, tatoCTA: 1.75, tatoTreino: 1.75, tatoTravou: 1.45, tatoPratique: 2.3 };
const log = {};
for (const [id, line] of Object.entries(LINES)) {
  const inFile = path.join(src, `${id}.wav`);
  if (!existsSync(inFile)) continue;
  const out = path.join(dst, `${id}.wav`);
  if (!TARGET[id]) { await copyFile(inFile, out); log[id] = 'cópia'; continue; }
  // 0) o Sora é ele, mas a única voz inglesa local é feminina (Zira): no ensaio, altura E
  //    formantes descem juntos (asetrate) até ~125 Hz e o atempo devolve a duração
  let shift = '';
  if (line.who === 'sora') {
    const src0 = readWav(await readFile(inFile)), a0 = analyze(src0, line.text);
    const k = a0.f0 ? Math.min(0.95, Math.max(0.68, 125 / a0.f0)) : 0.8;
    shift = `aresample=48000,asetrate=${Math.round(48000 * k)},aresample=48000,atempo=${(1 / k).toFixed(4)},`;
    log[`${id}:shift`] = { f0Before: a0.f0, factor: +k.toFixed(3) };
  }
  // 1) encurta pausas internas > 0,2 s
  const tmp = path.join(dst, `${id}.tmp.wav`);
  spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', inFile, '-af', `${shift}silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.2:stop_threshold=-45dB,apad=pad_dur=0.25`, '-ar', '48000', '-ac', '1', tmp]);
  const a = analyze(readWav(await readFile(tmp)), line.text);
  const spoken = a.off - a.on, tempo = Math.min(2.0, Math.max(1.0, spoken / TARGET[id]));
  // 2) acelera até a duração natural estimada (atempo preserva a altura)
  spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-af', `adelay=120|120,atempo=${tempo.toFixed(4)}`, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', out]);
  const b = analyze(readWav(await readFile(out)), line.text);
  log[id] = { before: +spoken.toFixed(2), tempo: +tempo.toFixed(2), after: +(b.off - b.on).toFixed(2), target: TARGET[id], f0: b.f0 };
  console.log(`${id.padEnd(18)} ${spoken.toFixed(2)} s → ×${tempo.toFixed(2)} → ${(b.off - b.on).toFixed(2)} s (alvo ${TARGET[id]})  f0 ${b.f0 ?? '?'} Hz${log[`${id}:shift`] ? ` (Sora: ${log[`${id}:shift`].f0Before} Hz × ${log[`${id}:shift`].factor})` : ''}`);
  spawnSync(process.platform === 'win32' ? 'cmd' : 'rm', process.platform === 'win32' ? ['/c', 'del', tmp] : ['-f', tmp]);
}
await writeFile(path.join(dst, 'fit.json'), JSON.stringify({ note: 'Ensaio ajustado a durações naturais estimadas. Não é voz final.', made: new Date().toISOString(), lines: log }, null, 1));
