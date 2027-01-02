// Builds the whole website into the website folder: npm run build
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './site-config.mjs';
import { LIVE } from './facts.mjs';
import * as T from './templates.mjs';
import { buildHome } from './home.mjs';
import { buildBlogIndex, buildPost } from './blog.mjs';
import { EXAMS, FORMULA_GROUPS, buildExamIndex, buildExam, buildFormulaIndex, buildFormulaGroup } from './study-pages.mjs';
import { buildAbout, buildContact, buildPrivacy, build404 } from './static-pages.mjs';
import { machineFiles } from './machine-files.mjs';
import { POSTS, LEFT_OUT } from './posts/index.mjs';
import { referencePages } from './reference-pages.mjs';
import { plainPages } from './plain-pages.mjs';
import { headerFile, redirectFile, vercelFile } from './headers.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const written = new Set();
async function writePage(rel, text) {
  const file = path.join(ROOT, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, text, 'utf8');
  written.add(rel);
}

// Dark mode is written once in the source and becomes two rules: the choice of the device, and the button in the header.
function expandDark(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n{2,}/g, '\n').replace(/@dark\{([^{}]*)\}/g, (_, body) => `@media(prefers-color-scheme:dark){:root:not([data-theme=light]){${body}}}\n:root[data-theme=dark]{${body}}`);
}

async function main() {
  const css = expandDark(await fs.readFile(new URL('./style.css', import.meta.url), 'utf8'));
  if (/@dark/.test(css)) throw new Error('A @dark block in src/style.css could not be read.');
  await writePage('assets/css/style.css', css);

  await writePage('index.html', buildHome(POSTS));
  await writePage('blog/index.html', buildBlogIndex(POSTS));
  for (const p of POSTS) await writePage(`blog/${p.slug}.html`, buildPost(p, POSTS));
  await writePage('exams/index.html', buildExamIndex());
  for (const e of EXAMS) await writePage(`exams/${e.slug}.html`, buildExam(e));
  await writePage('formulas/index.html', buildFormulaIndex());
  for (const [i, g] of FORMULA_GROUPS.entries()) await writePage(`formulas/${g.slug}.html`, buildFormulaGroup(g, i));
  await writePage('about.html', buildAbout());
  await writePage('contact.html', buildContact());
  await writePage('privacy.html', buildPrivacy());
  await writePage('404.html', build404());

  for (const [rel, html] of [...referencePages(), ...plainPages()]) await writePage(rel, html);
  for (const [rel, text] of Object.entries(machineFiles(POSTS))) await writePage(rel, text);

  await writePage('_headers', headerFile());
  await writePage('_redirects', redirectFile());
  await writePage('vercel.json', vercelFile());

  // A page that is no longer made must not stay behind.
  for (const dir of ['blog', 'exams', 'formulas', 'tools', 'questions', 'compare', 'rankings', 'downloads', 'cheat-sheets']) for (const f of await fs.readdir(path.join(ROOT, dir))) if (f.endsWith('.html') && !written.has(`${dir}/${f}`)) { await fs.rm(path.join(ROOT, dir, f)); console.log(`Removed an old page: ${dir}/${f}`); }

  const html = [...written].filter((f) => f.endsWith('.html')).length;
  console.log(`Built ${html} pages, ${POSTS.length} of them posts (${POSTS.filter((p) => p.lang === 'hi').length} in Hindi), for ${SITE.siteUrl}`);
  if (!LIVE) console.warn('WARNING: the app in ../dist could not be read. Numbers come from src/app-snapshot.json. Build again when the app starts.');
  if (LEFT_OUT.length) console.warn(`WARNING: left out, because src/posts/index.mjs has no TRY line for them: ${LEFT_OUT.join(', ')}`);
  for (const p of T.problems) console.warn(`WARNING: ${p}`);
  if (!SITE.supportEmail) console.warn('WARNING: supportEmail is empty in src/site-config.mjs. The contact page says the address opens at launch.');
  if (!SITE.playLive) console.log('Note: playLive is false, so buttons open the app in the browser and no page links to Google Play.');
}
await main();
