// Checks the finished website: npm run check. It starts its own server and its own Chrome, and stops both.
// npm run check -- --public checks the packed site in website/public. npm run check -- --quick leaves out Chrome.
import { spawn } from 'node:child_process';
import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './src/site-config.mjs';
import { F as FACTS } from './src/facts.mjs';
import { withChrome, wait } from './src/chrome.mjs';

const packed = process.argv.includes('--public'), quick = process.argv.includes('--quick');
const HERE = fileURLToPath(new URL('./', import.meta.url)), ROOT = packed ? path.join(HERE, 'public') : HERE, APP = packed ? path.join(ROOT, 'app') : path.join(HERE, '../dist');
const SKIP = new Set(['src', 'public', 'node_modules', 'app']), wrong = [], there = (f) => access(f).then(() => true, () => false);
const say = (page, text) => wrong.push(`${page}: ${text}`);

async function htmlFiles(dir, out = []) {
  for (const f of await readdir(dir, { withFileTypes: true })) {
    if (f.isDirectory()) { if (dir !== ROOT && dir !== HERE || !SKIP.has(f.name)) await htmlFiles(path.join(dir, f.name), out); } else if (f.name.endsWith('.html')) out.push(path.relative(ROOT, path.join(dir, f.name)).replace(/\\/g, '/'));
  }
  return out;
}
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html) => unescape(html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

// A heading is in sentence case when most of its words, after the first, start with a small letter. Names and exam names are left out of the count.
const NAMES = /^(SSC|CGL|CHSL|RRB|NTPC|IBPS|SBI|CAT|XAT|SNAP|GATE|TCS|NQT|UPSC|CUET|JEE|NEET|India|Indian|Exam|Pack|DailyReasoning|Google|Play|Class(es)?|Tier|Infosys|Wipro|Accenture|Cognizant|Capgemini|Systems?|Engineers?|Specialist|Programmer|PO|Clerk|Group|D|Hindi|English|YouTube|ChatGPT|Gemini|Feynman|Ninja|Digital|Prime|Section|Paper|I|II|STAR|HR|IIT|NIT|IIM|IIITs?|BITS|NIRF|MTS|GD|ALP|LIC|AAO|AFCAT|CDS|NDA|CLAT|NMAT|IPMAT|CSAT|State|PCS|CS|DA|PG|UG|[A-Z0-9&.,:/−-]+|\W*\d.*)[,:?.’']*s?$/;
function titleCase(h) {
  const words = h.replace(/["“”()]/g, '').split(/\s+/).slice(1).filter((w) => /^[A-Za-z]/.test(w) && w.length > 3 && !NAMES.test(w));
  return words.length > 2 && words.filter((w) => /^[A-Z]/.test(w)).length / words.length > 0.6;
}

const pages = (await htmlFiles(ROOT)).sort(), html = Object.fromEntries(await Promise.all(pages.map(async (p) => [p, await readFile(path.join(ROOT, p), 'utf8')])));
const titles = {}, descriptions = {}, linked = new Set();
// The address in a link, to the file it opens. The same order as the web hosts: the file, the folder's index.html, name.html.
async function target(from, href) {
  const clean = decodeURIComponent(href.split(/[?#]/)[0]), rel = path.posix.normalize(path.posix.join(path.posix.dirname(from), clean || path.posix.basename(from)));
  if (rel.startsWith('..')) return null;
  if (rel === 'app/' || rel.startsWith('app/')) return (await there(path.join(APP, rel.slice(4) || 'index.html'))) ? 'app' : null;
  for (const f of rel.endsWith('/') || rel === '.' ? [path.posix.join(rel, 'index.html')] : [rel, `${rel}.html`, `${rel}/index.html`]) if (html[f] || (path.extname(f) && (await there(path.join(ROOT, f))))) return f;
  return null;
}

for (const page of pages) {
  const h = html[page], body = h.slice(h.indexOf('<body')), text = textOf(body), one = (re) => unescape(h.match(re)?.[1] || '').trim();
  const title = one(/<title>([\s\S]*?)<\/title>/), description = one(/<meta name="description" content="([^"]*)"/);
  // Basics
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) say(page, `has ${h1} h1 headings`);
  if (!title) say(page, 'has no title'); else if (title.length > 65) say(page, `title has ${title.length} letters, more than 65`);
  if (description.length < 60 || description.length > 165) say(page, `description has ${description.length} letters, not 60 to 165`);
  if (titles[title]) say(page, `has the same title as ${titles[title]}`); titles[title] = page;
  if (descriptions[description]) say(page, `has the same description as ${descriptions[description]}`); descriptions[description] = page;
  if (!/<html lang="(en-IN|en|hi|hi-IN)"/.test(h)) say(page, 'has no language');
  if (page !== '404.html') {
    const want = `${SITE.siteUrl}/${page.replace(/index\.html$/, '').replace(SITE.cleanUrls ? /\.html$/ : /$^/, '')}`;
    if (one(/<link rel="canonical" href="([^"]*)"/) !== want) say(page, `canonical is not ${want}`);
  }
  // Pictures, links and files
  for (const [img] of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(img)) say(page, `picture without alt: ${img.slice(0, 90)}`);
  for (const [, href] of h.replace(/<script\b[\s\S]*?<\/script>/g, (s) => s.slice(0, s.indexOf('>') + 1)).matchAll(/<(?:a|link|img|script|source)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|data:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith('/')) { if (page !== '404.html') say(page, `link starts with a slash, so it breaks in a sub-folder: ${href}`); continue; }
    const file = await target(page, unescape(href));
    if (!file) { say(page, `broken link: ${href}`); continue; }
    if (file !== page) linked.add(file);
    const id = href.split('#')[1];
    if (id && html[file] && !html[file].includes(`id="${decodeURIComponent(id)}"`)) say(page, `no such place on the page: ${href}`);
  }
  // Promises the site must keep
  if (!SITE.playLive && /play\.google\.com|market:\/\//.test(h)) say(page, 'links to the Google Play listing, and playLive is false');
  if (!SITE.supportEmail && /mailto:/.test(h)) say(page, 'shows an email link, and supportEmail is empty');
  for (const [, json] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(json); } catch { say(page, 'search data (JSON-LD) cannot be read'); } if (/aggregateRating|"review"/i.test(json)) say(page, 'search data claims a rating or a review'); }
  // Words that were wrong before
  const found = (re) => text.match(re)?.[0];
  const levels = found(/\b(ten|10|20|many|several|five|5)\s+(new\s+)?questions?\s+(in|per|on|at|for)\s+(each|every|a|one)\s+level\b|\blevels? of (ten|10|20|five|5) questions\b|\bquestion levels?\b/i);
  if (levels) say(page, `a level in the app is one question: "${levels}"`);
  const hindi = found(/\b(the )?(whole|entire|complete) app\b[^.?]{0,40}\b(Hindi)\b|\b(fully|completely|everything( is)?) in Hindi\b/i);
  if (hindi && !/\bnot\b/i.test(hindi)) say(page, `not all of the app is in Hindi: "${hindi}"`);
  for (const [, n] of text.matchAll(/\b(\d{3,})(?:\+)? lessons\b/g)) if (+n !== +String(FACTS.lessons).replace(/\D/g, '')) say(page, `says ${n} lessons, and the app has ${FACTS.lessons}`);
  if (text.includes('—') || title.includes('—')) say(page, `long dash: "${(text.match(/.{0,30}—.{0,20}/) || [''])[0]}"`);
  for (const [, , inner] of body.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/g)) { const t = textOf(inner).trim(); if (titleCase(t)) say(page, `heading has a capital on every word: "${t}"`); }
  const open = found(/\{\{\w+\}\}|\bundefined\b|\bNaN\b|\[object Object\]/);
  if (open) say(page, `unfinished text: "${open}"`);
}
for (const page of pages) if (page !== 'index.html' && page !== '404.html' && !linked.has(page)) say(page, 'no other page links to it');
const map = await readFile(path.join(ROOT, 'sitemap.xml'), 'utf8'), inMap = new Set([...map.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]));
for (const page of pages) if (page !== '404.html' && !inMap.has(`${SITE.siteUrl}/${page.replace(/index\.html$/, '').replace(SITE.cleanUrls ? /\.html$/ : /$^/, '')}`)) say(page, 'is missing in sitemap.xml');
if (inMap.size !== pages.length - 1) say('sitemap.xml', `has ${inMap.size} addresses for ${pages.length - 1} pages`);
if (packed) {
  const worker = await readFile(path.join(APP, 'sw.js'), 'utf8');
  for (const f of await readdir(APP)) if (/\.(js|css)$/.test(f) && f !== 'sw.js' && !worker.includes(`'./${f}'`)) say('app/sw.js', `does not list ${f}, so the app will not open without internet`);
}
console.log(`Read ${pages.length} pages: titles, descriptions, links, pictures, search data and wording.`);

// In the browser: what only a screen can show.
const LOOK = `(()=>{const W=document.documentElement.clientWidth,out=[],seen=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&!e.closest('[hidden],.sr-only,.skip-link')&&!(e.closest('details:not([open])')&&!e.closest('summary'))};
if(document.documentElement.scrollWidth>W)out.push('is wider than the screen ('+document.documentElement.scrollWidth+' px)');
const slides=(e)=>{for(let p=e.parentElement;p;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowX))return true};
for(const e of document.querySelectorAll('main *'))if(seen(e)&&!e.closest('svg')&&!slides(e)){const r=e.getBoundingClientRect();if(r.right>W+1&&getComputedStyle(e).position!=='absolute'){out.push('goes over the right edge: '+e.tagName.toLowerCase()+'.'+e.className+' "'+e.textContent.trim().slice(0,30)+'"');break}}
for(const e of document.querySelectorAll('button,select,input,summary,.btn,.chip,nav a,footer a'))if(seen(e)&&e.type!=='checkbox'&&e.type!=='radio'){const r=e.getBoundingClientRect();if(r.width<24||r.height<24){out.push('too small to tap ('+Math.round(r.width)+' x '+Math.round(r.height)+'): '+(e.textContent.trim()||e.getAttribute('aria-label')||e.id).slice(0,30))}}
for(const e of document.querySelectorAll('body *'))if(!e.closest('svg,script,style')&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&seen(e)&&parseFloat(getComputedStyle(e).fontSize)<12){out.push('text smaller than 12 px: "'+e.textContent.trim().slice(0,30)+'"');break}
for(const t of document.querySelectorAll('svg text')){const s=t.ownerSVGElement;if(s.closest('[aria-hidden=true]'))continue;const v=s.viewBox.baseVal,r=s.getBoundingClientRect();if(v&&v.width&&r.width&&parseFloat(getComputedStyle(t).fontSize)*Math.min(r.width/v.width,r.height/v.height)<9.5){out.push('words in a drawing too small: "'+t.textContent+'"');break}}
return out})()`;
if (!quick) {
  const server = spawn(process.execPath, [path.join(HERE, 'serve.mjs'), '127.0.0.1', '0', ...(packed ? ['--public'] : [])], { stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    const base = await new Promise((ok) => server.stdout.on('data', (d) => { const m = String(d).match(/http:\/\/127\.0\.0\.1:\d+/); if (m) ok(m[0]); }));
    await withChrome(async ({ tab }) => {
      const todo = pages.filter((p) => p !== '404.html');
      await Promise.all(Array.from({ length: 8 }, async () => {
        const t = await tab({ width: 375, height: 800, mobile: true });
        await t.S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
        while (todo.length) {
          const page = todo.pop();
          t.errors.length = 0;
          for (const width of [375, 320]) {
            await t.S('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: true });
            if (width === 375) await t.open(`${base}/${page}`); else await wait(60);
            for (const text of (await t.run(LOOK)) || ['could not be looked at']) say(page, `at ${width} px: ${text}`);
          }
          for (const e of t.errors) say(page, `error in the browser: ${e.slice(0, 160)}`);
        }
      }));
    });
    console.log(`Opened ${pages.length - 1} pages in Chrome at 375 and 320 pixels: width, tap size, text size and errors.`);
  } finally { server.kill(); }
}
if (wrong.length) { console.error(`\n${wrong.length} to fix:\n- ${[...new Set(wrong)].join('\n- ')}`); process.exit(1); }
console.log(`PASS. ${pages.filter((p) => /^blog\/(?!index)/.test(p)).length} posts, playLive ${SITE.playLive}, support email ${SITE.supportEmail ? 'set' : 'not set yet'}.`);
