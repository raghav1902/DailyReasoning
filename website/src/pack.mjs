// Makes the folder that goes online: npm run pack. It builds the site, then puts the pages and the app in website/public/.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url)), OUT = path.join(ROOT, 'public'), DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
// Only these leave the folder. A new file type stays at home until it is added here.
const PAGE = /\.(html|xml|txt|css|js|svg|png|webp|ico|woff2)$/, EXTRA = new Set(['_headers', '_redirects']), SKIP = new Set(['src', 'public', 'node_modules']);

await import('./build.mjs');
await fs.rm(OUT, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
await fs.mkdir(OUT, { recursive: true });
let files = 0, bytes = 0;
async function copy(from, to, ok) {
  for (const item of await fs.readdir(from, { withFileTypes: true })) {
    const a = path.join(from, item.name), b = path.join(to, item.name);
    if (item.name.startsWith('.') || (from === ROOT && SKIP.has(item.name))) continue;
    if (item.isDirectory()) { await copy(a, b, ok); continue; }
    if (!ok(item.name)) continue;
    await fs.mkdir(to, { recursive: true });
    await fs.copyFile(a, b);
    files++; bytes += (await fs.stat(b)).size;
  }
}
await copy(ROOT, OUT, (name) => EXTRA.has(name) || PAGE.test(name));
if (!existsSync(path.join(DIST, 'index.html'))) throw new Error('The app is missing: ../dist/index.html was not found.');
await copy(DIST, path.join(OUT, 'app'), (name) => !/\.(map|md|log)$/.test(name));
for (const must of ['index.html', '404.html', '_headers', 'app/index.html', 'app/sw.js']) if (!existsSync(path.join(OUT, must))) throw new Error(`public/${must} is missing.`);
// The app opens without internet only if its worker knows every file.
const worker = await fs.readFile(path.join(OUT, 'app/sw.js'), 'utf8'), unknown = (await fs.readdir(path.join(OUT, 'app'))).filter((f) => /\.(js|css)$/.test(f) && f !== 'sw.js' && !worker.includes(`'./${f}'`));
if (unknown.length) console.warn(`WARNING: the app will not open without internet. ../dist/sw.js does not list: ${unknown.join(', ')}. Finish the app first, then pack again.`);
console.log(`Packed ${files} files, ${(bytes / 1048576).toFixed(1)} MB, in website/public. This is the folder to put online. Read DEPLOY.md.`);
