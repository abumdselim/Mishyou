/**
 * serve-static.js — mirror of Cloudflare Pages clean-URL resolution for
 * the Next.js static export in ./out. python http.server cannot serve
 * /work → work.html; this resolves like Pages does (plus 404.html).
 * Usage: node scripts/serve-static.js [port=3000]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..', 'out');
const PORT = Number(process.argv[2] || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
};

function resolve(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  const file = path.join(ROOT, p);
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    const idx = path.join(file, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }
  if (fs.existsSync(file + '.html')) return file + '.html';
  const notFound = path.join(ROOT, '404.html');
  if (fs.existsSync(notFound)) return notFound;
  return null;
}

http
  .createServer((req, res) => {
    const file = resolve(req.url);
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    const notFoundPage = file.endsWith('404.html');
    res.writeHead(notFoundPage ? 404 : 200, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, () => console.log(`serving out/ on http://localhost:${PORT}`));
