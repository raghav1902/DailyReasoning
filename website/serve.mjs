// Looks at the site on this computer: npm start, then open http://127.0.0.1:4174
// node serve.mjs 127.0.0.1 4175 --public shows the packed site, exactly as it will go online.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { HEADERS, REDIRECTS } from './src/headers.mjs';

const args = process.argv.slice(2), packed = args.includes('--public'), [hostArg, portArg] = args.filter((a) => !a.startsWith('--'));
const ROOT = fileURLToPath(new URL(packed ? './public/' : './', import.meta.url));
const APP = packed ? path.join(ROOT, 'app/') : fileURLToPath(new URL('../dist/', import.meta.url));
// Working files that never go online.
const PRIVATE = packed ? /^\/_(headers|redirects)$/ : /^\/(src|public|node_modules|\.[^/]*)(\/|$)|^\/[^/]+\.(mjs|json|md)$|^\/_(headers|redirects)$/;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
const TEXT = /\.(html|css|js|json|webmanifest|xml|txt|svg)$/;

async function find(pathname) {
  const inApp = pathname.startsWith('/app/'), base = inApp ? APP : ROOT, file = path.join(base, inApp ? pathname.slice(5) : pathname.slice(1));
  if (!file.startsWith(base)) return null;
  // The same order as the hosts: the file, the folder's index.html, then name.html.
  for (const f of pathname.endsWith('/') ? [path.join(file, 'index.html')] : [file, `${file}.html`]) {
    try { if ((await fs.stat(f)).isFile()) return f; } catch { /* try the next one */ }
  }
  return null;
}
const isFolder = async (p) => { try { return (await fs.stat(p)).isDirectory(); } catch { return false; } };

const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    if (pathname.includes('\0') || pathname.includes('..')) throw new Error('Bad path');
    const moved = REDIRECTS.find(([from]) => from === pathname);
    if (moved || pathname === '/app' || (!PRIVATE.test(pathname) && !pathname.endsWith('/') && (await isFolder(path.join(ROOT, pathname))))) {
      res.writeHead(302, { Location: moved ? moved[1] : `${pathname}/` });
      return res.end();
    }
    const file = PRIVATE.test(pathname) ? null : await find(pathname), send = file || path.join(ROOT, '404.html'), ext = path.extname(send);
    const headers = {};
    for (const [p, h] of HEADERS) if (p.endsWith('*') ? pathname.startsWith(p.slice(0, -1)) : pathname === p) Object.assign(headers, h);
    delete headers['Strict-Transport-Security'];
    res.writeHead(file ? 200 : 404, { ...headers, 'Cache-Control': 'no-cache', 'Content-Type': (TYPES[ext] || 'application/octet-stream') + (TEXT.test(send) ? '; charset=utf-8' : '') });
    res.end(await fs.readFile(send));
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Bad request');
  }
});
const host = hostArg || process.env.HOST || '127.0.0.1';
server.listen(Number(portArg || process.env.PORT || 4174), host, () => {
  const { port } = server.address();
  console.log(`Website: http://${host === '0.0.0.0' ? '127.0.0.1' : host}:${port}   App: http://${host === '0.0.0.0' ? '127.0.0.1' : host}:${port}/app/`);
  if (host === '0.0.0.0') for (const info of Object.values(os.networkInterfaces()).flat()) if (info?.family === 'IPv4' && !info.internal) console.log(`On your phone, same Wi-Fi: http://${info.address}:${port}`);
});
