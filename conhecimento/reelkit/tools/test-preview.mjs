// Teste da demo da landing (preview.html) em navegador real, com rede simulada:
// nada de vídeo antes do clique; depois, só UMA versão (16:9 no desktop, 9:16 no celular);
// legenda VTT carregada; transcrição preenchida; todos os CTAs no destino verificado;
// tempo até o primeiro quadro em 4G e 4G lento. Rede simulada no localhost ≠ produção.
//   node v8-publica/tools/test-preview.mjs → review/qc/preview-test.json + capturas
import { chromium } from 'playwright';
import path from 'node:path';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const qc = path.join(here, '..', 'review', 'qc');
await mkdir(qc, { recursive: true });
const CTA = 'https://batatalk.com.br/';
const NETS = {
  '4G': { latency: 85, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 },
  '4G lento': { latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 },
};
const DEVICES = {
  desktop: { viewport: { width: 1366, height: 800 }, expect: 'V8_PUBLICA_LANDING_WEB_16x9.mp4' },
  celular: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, expect: 'V8_PUBLICA_LANDING_WEB_9x16.mp4' },
};
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--autoplay-policy=user-gesture-required'] });
const results = [];
for (const [device, cfg] of Object.entries(DEVICES)) {
  for (const [netName, net] of Object.entries(NETS)) {
    const { expect: expected, ...ctxOpts } = cfg;
    const ctx = await browser.newContext(ctxOpts);
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, ...net });
    const reqs = [], errors = [], bytes = {};
    page.on('request', (r) => reqs.push({ url: r.url(), at: Date.now(), range: r.headers().range || null }));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(e.message));
    cdp.on('Network.loadingFinished', (e) => { bytes[e.requestId] = e.encodedDataLength; });
    const tLoad0 = Date.now();
    await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/preview.html`, { waitUntil: 'load' });
    const pageLoadMs = Date.now() - tLoad0;
    const videoBeforeClick = reqs.filter((r) => /\.mp4/.test(r.url)).length;
    const ctas = await page.$$eval('[data-cta]', (els) => els.map((e) => ({ where: e.dataset.cta, href: e.href, visible: !!(e.offsetWidth || e.offsetHeight) })));
    const videoAttrs = await page.$eval('[data-video]', (v) => ({ controls: v.controls, playsInline: v.playsInline, preload: v.preload, autoplay: v.autoplay, muted: v.muted, src: v.currentSrc || v.getAttribute('src') }));
    const t0 = Date.now();
    await page.click('[data-open-video]');
    const timing = await page.evaluate(() => new Promise((resolve) => {
      const v = document.querySelector('[data-video]'), t = performance.now(), out = {};
      const done = () => { if (out.firstFrameMs != null && out.canplayMs != null) resolve(out); };
      v.addEventListener('canplay', () => { out.canplayMs = Math.round(performance.now() - t); done(); }, { once: true });
      const rvfc = () => v.requestVideoFrameCallback(() => { out.firstFrameMs = Math.round(performance.now() - t); done(); });
      if (v.requestVideoFrameCallback) rvfc(); else out.firstFrameMs = -1;
      setTimeout(() => resolve({ ...out, timeout: true }), 60000);
    }));
    await page.waitForTimeout(1500);
    const state = await page.evaluate(() => {
      const v = document.querySelector('[data-video]'), tr = v.textTracks[0];
      return { src: v.currentSrc.split('/').pop(), paused: v.paused, currentTime: +v.currentTime.toFixed(2), muted: v.muted, track: tr ? { mode: tr.mode, cues: tr.cues ? tr.cues.length : 0 } : null, transcriptLines: document.querySelectorAll('[data-transcript] p').length, weightLabel: document.querySelector('[data-weight]').textContent, poster: v.poster.split('/').pop() };
    });
    const mp4 = [...new Set(reqs.filter((r) => /\.mp4/.test(r.url) && r.at >= t0).map((r) => r.url.split('/').pop()))];
    const shot = path.join(qc, `preview-${device}-${netName.replace(' ', '-')}.png`);
    await page.screenshot({ path: shot });
    const fileSize = (await stat(path.join(here, '..', '..', 'entrega', 'v8-publica', expected))).size;
    results.push({
      device, net: netName, net_params: net, pageLoadMs, videoRequestsBeforeClick: videoBeforeClick, videoRequestedAfterClick: mp4, expected, onlyExpected: mp4.length === 1 && mp4[0] === expected,
      fileMB: +(fileSize / 1e6).toFixed(2), clickToCanplayMs: timing.canplayMs ?? null, clickToFirstFrameMs: timing.firstFrameMs ?? null, timeout: !!timing.timeout,
      state, videoAttrs, ctas, ctasOk: ctas.every((c) => c.href === CTA), errors: [...new Set(errors)], screenshot: path.relative(path.join(here, '..'), shot).replace(/\\/g, '/'),
    });
    console.log(`${device} · ${netName}: antes do clique ${videoBeforeClick} pedido(s) de vídeo; depois ${mp4.join(', ') || '—'}; canplay ${timing.canplayMs} ms; 1º quadro ${timing.firstFrameMs} ms; ${state.src} t=${state.currentTime}s; VTT ${state.track?.cues ?? 0} falas; transcrição ${state.transcriptLines} linhas; CTAs ${ctas.every((c) => c.href === CTA) ? 'ok' : 'ERRO'}; erros ${errors.length}`);
    await ctx.close();
  }
}
await browser.close(); await srv.close();
const pass = results.every((r) => r.videoRequestsBeforeClick === 0 && r.onlyExpected && r.ctasOk && r.state.track?.cues > 0 && r.state.transcriptLines > 0 && !r.timeout && r.errors.length === 0);
await writeFile(path.join(qc, 'preview-test.json'), JSON.stringify({ date: new Date().toISOString(), note: 'localhost com rede emulada pelo Chromium (CDP); não é medição de produção', pass, results }, null, 1));
console.log(pass ? 'PASS' : 'FAIL', '→ review/qc/preview-test.json');
