// Servidor estático local do filme V8. Serve a RAIZ do repositório (somente leitura)
// porque o filme importa os módulos reais do produto (character-rig.js, tato-guide.js,
// world-map.js…) e os assets com caminho absoluto (/assets/interiors/…).
// Nunca entrega arquivos ocultos (.env, .git…), código de servidor nem documentos
// internos: só o que o navegador do app já recebe, mais a pasta do filme.
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
};
const DENY = [/(^|\/)\./, /^server\//, /^supabase\//, /^company\//, /^scripts\//, /^qa\//, /^node_modules\//, /^admin\//, /\.md$/i, /\.log$/i];

export function serve(root = REPO) {
  const server = http.createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
    const url = new URL(req.url, 'http://x');
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const file = path.resolve(root, rel || 'index.html');
    const inside = path.relative(root, file).replace(/\\/g, '/');
    const filmFolder = inside.startsWith('batatalk-launch-video/');
    if (inside.startsWith('..') || path.isAbsolute(inside) || (!filmFolder && DENY.some((re) => re.test(inside))) || /(^|\/)\./.test(inside)) { res.writeHead(403).end(); return; }
    try {
      const info = await stat(file);
      if (!info.isFile()) throw new Error('not a file');
      const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
      // pedidos por intervalo (o <video> pede assim para começar e para avançar), como um servidor de produção
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (range && (range[1] || range[2])) {
        let a = range[1] ? +range[1] : Math.max(0, info.size - +range[2]);
        let b = range[1] && range[2] ? Math.min(+range[2], info.size - 1) : info.size - 1;
        if (a >= info.size || a > b) { res.writeHead(416, { 'content-range': `bytes */${info.size}` }).end(); return; }
        res.writeHead(206, { 'content-type': type, 'content-range': `bytes ${a}-${b}/${info.size}`, 'accept-ranges': 'bytes', 'content-length': b - a + 1, 'cache-control': 'no-store' });
        if (req.method === 'HEAD') { res.end(); return; }
        createReadStream(file, { start: a, end: b }).pipe(res);
        return;
      }
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': body.length, 'cache-control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    resolve({ url: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.close(r)) });
  }));
}

// `node v8-publica/tools/serve.mjs` sobe o servidor e imprime o endereço do filme.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const s = await serve();
  console.log(`${s.url}/batatalk-launch-video/v8-publica/film.html?format=16x9&cut=master`);
}
