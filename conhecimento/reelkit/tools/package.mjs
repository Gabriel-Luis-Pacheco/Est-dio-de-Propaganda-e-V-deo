// Pacote final de entrega/v8-publica/ a partir dos MP4 JÁ montados e do QC (tools/qc.mjs):
// folhas de contato com timecode, pôsteres por proporção, stems em FLAC e MANIFEST.json.
//   node v8-publica/tools/package.mjs
import ffmpegPath from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..'), lv = path.resolve(root, '..'), repo = path.resolve(lv, '..');
const OUT = path.join(lv, 'entrega', 'v8-publica');
const node = process.execPath;
const run = (bin, args) => spawnSync(bin, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

// arquivo · corte · formato · função · pôster (s) · legendas
const FILES = [
  ['V8_PUBLICA_MASTER_16x9.mp4', 'master', '16x9', 'Filme principal', 2.6, 'V8_PUBLICA_MASTER'],
  ['V8_PUBLICA_MASTER_9x16.mp4', 'master', '9x16', 'Master vertical dirigido', 2.6, 'V8_PUBLICA_MASTER'],
  ['V8_PUBLICA_SOCIAL_9x16.mp4', 'social', '9x16', 'Identificação e compartilhamento', 1.5, 'V8_PUBLICA_SOCIAL_9x16'],
  ['V8_PUBLICA_AD_A_9x16.mp4', 'adA', '9x16', 'Anúncio — gancho A: “Entendi. Só não saiu.”', 2.4, 'V8_PUBLICA_AD_A_9x16'],
  ['V8_PUBLICA_AD_B_9x16.mp4', 'adB', '9x16', 'Anúncio — gancho B: cabeça × balcão', 1.0, 'V8_PUBLICA_AD_B_9x16'],
  ['V8_PUBLICA_AD_C_9x16.mp4', 'adC', '9x16', 'Anúncio — gancho C: “Travou? O Tato ajuda.”', 3.0, 'V8_PUBLICA_AD_C_9x16'],
  ['V8_PUBLICA_LANDING_16x9.mp4', 'landing', '16x9', 'Demonstração para decisão (master da landing)', 1.0, 'V8_PUBLICA_LANDING'],
  ['V8_PUBLICA_LANDING_9x16.mp4', 'landing', '9x16', 'Demonstração mobile (master da landing)', 1.0, 'V8_PUBLICA_LANDING'],
  ['V8_PUBLICA_LANDING_WEB_16x9.mp4', 'landing', '16x9', 'Cópia web horizontal (player da landing)', null, 'V8_PUBLICA_LANDING'],
  ['V8_PUBLICA_LANDING_WEB_9x16.mp4', 'landing', '9x16', 'Cópia web vertical (player da landing)', null, 'V8_PUBLICA_LANDING'],
  ['V8_PUBLICA_BUMPER_9x16.mp4', 'bumper', '9x16', 'Marca, categoria e convite', 3.0, 'V8_PUBLICA_BUMPER_9x16'],
];
const RENDER = {
  master: (f) => `node v8-publica/tools/render.mjs --cut master --format ${f} --fps 30 && node v8-publica/tools/build.mjs --cut master --format ${f} --fps 30 --out entrega/v8-publica/V8_PUBLICA_MASTER_${f}.mp4`,
  social: () => 'node v8-publica/tools/render.mjs --cut social --format 9x16 --fps 30 && node v8-publica/tools/build.mjs --cut social --format 9x16 --fps 30 --out entrega/v8-publica/V8_PUBLICA_SOCIAL_9x16.mp4',
  ad: () => 'node v8-publica/tools/render.mjs --cut adA|adB|adC --format 9x16 --fps 30 --to 4 (cada gancho) && node v8-publica/tools/render.mjs --cut adA --format 9x16 --fps 30 --from 4 (corpo comum) && node v8-publica/tools/build-ads.mjs --fps 30',
  landing: (f, web) => `node v8-publica/tools/render.mjs --cut landing --format ${f} --fps 30 && node v8-publica/tools/build.mjs --cut landing --format ${f} --fps 30${web ? ' --web' : ''} --out entrega/v8-publica/V8_PUBLICA_LANDING${web ? '_WEB' : ''}_${f}.mp4`,
  bumper: () => 'node v8-publica/tools/render.mjs --cut bumper --format 9x16 --fps 30 && node v8-publica/tools/build.mjs --cut bumper --format 9x16 --fps 30 --out entrega/v8-publica/V8_PUBLICA_BUMPER_9x16.mp4',
};
const commit = run('git', ['-C', repo, 'rev-parse', 'HEAD']).stdout.trim();
const branch = run('git', ['-C', repo, 'rev-parse', '--abbrev-ref', 'HEAD']).stdout.trim();
const voices = JSON.parse(await readFile(path.join(root, 'generated', 'voices.json'), 'utf8'));
await mkdir(path.join(OUT, 'posters'), { recursive: true });
await mkdir(path.join(OUT, 'contato'), { recursive: true });

const entries = [];
for (const [name, cut, format, role, posterAt, capBase] of FILES) {
  const file = path.join(OUT, name);
  if (!existsSync(file)) { entries.push({ file: `entrega/v8-publica/${name}`, cut, format, role, status: 'AUSENTE — não renderizado' }); console.log('ausente:', name); continue; }
  const base = name.replace(/\.mp4$/, '');
  // folha de contato + pôster (o pôster sai do próprio MP4 final)
  const sheetArgs = [path.join(here, 'contact-sheet.mjs'), file, '--out', path.join(OUT, 'contato', `${base}.contato.jpg`)];
  if (posterAt != null) sheetArgs.push('--poster', String(posterAt), '--poster-out', path.join(OUT, 'posters', `${base}.jpg`));
  const sheet = run(node, sheetArgs); process.stdout.write(sheet.stdout);
  const qcFile = path.join(root, 'review', 'qc', `${name}.qc.json`);
  const qc = existsSync(qcFile) ? JSON.parse(await readFile(qcFile, 'utf8')) : null;
  const tags = JSON.parse(run(ffprobe.path, ['-v', 'error', '-show_entries', 'format_tags=comment,title', '-of', 'json', file]).stdout || '{}').format?.tags || {};
  const web = name.includes('_WEB_');
  entries.push({
    versao: 'V8 pública', variante: cut, formato: format, funcao: role,
    file: `entrega/v8-publica/${name}`,
    sha256: qc?.sha256, bytes: qc?.bytes, duracao_s: qc?.duration,
    dimensoes: qc?.video ? `${qc.video.width}x${qc.video.height}` : null, fps: qc?.video?.fps,
    video: qc?.video && { codec: qc.video.codec, perfil: qc.video.profile, pix_fmt: qc.video.pix_fmt, cor: qc.video.color },
    audio: qc?.audio && { ...qc.audio, lufs_integrado: qc.loudness.integrated_lufs, pico_verdadeiro_dbtp: qc.loudness.true_peak_dbtp, lra: qc.loudness.lra },
    qc: qc?.checks, sinais: qc?.signal,
    legendas: { vtt: `entrega/v8-publica/${capBase}.pt-BR.vtt`, transcricao: `entrega/v8-publica/${capBase}.transcricao.md` },
    poster: posterAt != null ? `entrega/v8-publica/posters/${base}.jpg` : `entrega/v8-publica/posters/V8_PUBLICA_LANDING_${format}.jpg`,
    folha_de_contato: `entrega/v8-publica/contato/${base}.contato.jpg`,
    stems: `entrega/v8-publica/stems/${cut}/`,
    fonte: { repositorio_commit: commit, branch, render: tags.comment || null, codigo: 'batatalk-launch-video/v8-publica/', vozes: `${voices.set}${voices.provisional ? ' (ENSAIO)' : ''}` },
    comando: cut.startsWith('ad') ? RENDER.ad() : cut === 'landing' ? RENDER.landing(format, web) : RENDER[cut](format),
    status_revisao: voices.provisional
      ? 'Imagem e montagem revisadas por quadros (autoavaliação). Vozes de ENSAIO: não é master aprovado nem material para veicular. Falta escuta humana.'
      : 'Imagem, montagem e mixagem revisadas e medidas (autoavaliação). Vozes finais por TTS (escolhidas por transcrição, altura e duração; aviso de IA no convite). Falta escuta humana antes de veicular.',
  });
}

// stems em FLAC (sem perdas): vozes, música, ambiência, efeitos e a mixagem usada no MP4
for (const cut of ['master', 'social', 'adA', 'adB', 'adC', 'landing', 'bumper']) {
  const dir = path.join(OUT, 'stems', cut);
  await mkdir(dir, { recursive: true });
  for (const s of ['voices', 'music', 'ambience', 'sfx', 'mix']) {
    const src = path.join(root, 'audio', 'out', cut, `${s}.wav`);
    if (existsSync(src)) run(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-c:a', 'flac', '-compression_level', '8', path.join(dir, `${s}.flac`)]);
  }
  const loud = path.join(root, 'audio', 'out', cut, 'loudness.json');
  if (existsSync(loud)) await writeFile(path.join(dir, 'loudness.json'), await readFile(loud));
}

const manifest = {
  versao: 'V8 pública', gerado_em: new Date().toISOString(),
  produto: { repositorio_commit: commit, branch },
  vozes: { conjunto: voices.set, provisorias: voices.provisional, nota: voices.provisional ? 'Áudio de ENSAIO (vozes locais do Windows + 1 take da V7). Vozes finais dependem de autorização de TTS ou gravação.' : 'Vozes finais geradas por IA (OpenAI gpt-4o-mini-tts-2025-12-15; elenco e takes em audio/voices/final/picks.json). O aviso “Vozes geradas por IA” está no convite de cada corte, na NOTE das legendas e nas transcrições. Falta escuta humana.' },
  render: { metodo: 'renderer próprio (HTML/CSS/JS → Playwright/Edge → FFmpeg), 30 q/s, motion blur por subquadros nos movimentos, grão 3,5%', cache: '%TEMP%/batatalk-v8p/<corte>-<formato>-<fps>-<hash>' },
  arquivos: entries,
  procedencia: 'entrega/v8-publica/PROVENIENCIA-E-LICENCAS.md',
};
await writeFile(path.join(OUT, 'MANIFEST.json'), JSON.stringify(manifest, null, 1));
console.log(`MANIFEST.json: ${entries.length} arquivos (${entries.filter((e) => e.status).length} ausentes)`);
