import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./', import.meta.url));
const blockedPrefixes = ['/src/', '/package.json', '/serve.mjs', '/.git'];
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cache-Control': 'no-cache'
};

async function tryReadFile(filePath) {
  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) return null;
    const data = await fs.readFile(filePath);
    return { data, filePath };
  } catch {
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\0')) throw new Error('Bad path');
    if (blockedPrefixes.some((p) => pathname === p || pathname.startsWith(p))) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...securityHeaders });
      const nf = await tryReadFile(path.join(root, '404.html'));
      res.end(nf ? nf.data : 'Not Found');
      return;
    }

    let candidate = path.resolve(root, '.' + pathname);
    const rel = path.relative(root, candidate);
    if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error('Traversal');

    let result = await tryReadFile(candidate);
    if (!result && pathname.endsWith('/')) {
      result = await tryReadFile(path.join(candidate, 'index.html'));
    }
    if (!result && !path.extname(candidate)) {
      result = await tryReadFile(path.join(candidate, 'index.html'));
      if (!result) result = await tryReadFile(candidate + '.html');
    }

    if (!result) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...securityHeaders });
      const nf = await tryReadFile(path.join(root, '404.html'));
      res.end(nf ? nf.data : '404 — Page not found');
      return;
    }

    const ext = path.extname(result.filePath).toLowerCase();
    res.writeHead(200, {
      ...securityHeaders,
      'Content-Type': types[ext] || 'application/octet-stream'
    });
    res.end(result.data);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders });
    res.end('Bad request');
  }
});

const host = process.argv[2] || process.env.HOST || '127.0.0.1';
const port = Number(process.argv[3] || process.env.PORT || 4174);

server.listen(port, host, () => {
  const actualPort = server.address().port;
  console.log(`DailyReasoning Website at http://${host === '0.0.0.0' ? '127.0.0.1' : host}:${actualPort}`);
  if (host === '0.0.0.0') {
    for (const list of Object.values(os.networkInterfaces())) {
      for (const info of list || []) {
        if (info.family === 'IPv4' && !info.internal) {
          console.log(`Network URL: http://${info.address}:${actualPort}`);
        }
      }
    }
  }
});
