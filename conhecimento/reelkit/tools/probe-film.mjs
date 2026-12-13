// Avalia uma expressão dentro da página do filme (depuração).
//   node v8-publica/tools/probe-film.mjs --cut master --format 16x9 "expr"
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const cut = opt('--cut', 'master'), format = opt('--format', '16x9');
const expr = args.filter((a, i) => !a.startsWith('--') && !['--cut', '--format'].includes(args[i - 1])).join(' ');
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-gpu'] });
const page = await browser.newPage({ viewport: format === '9x16' ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 120000 });
await page.evaluate(() => window.__film?.ready());
console.log(JSON.stringify(await page.evaluate((e) => eval(e), expr), null, 1));
await browser.close(); await srv.close();
