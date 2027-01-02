// Makes the picture that WhatsApp, LinkedIn and X show next to a shared link: npm run og. Needs Google Chrome.
import { readFile, writeFile } from 'node:fs/promises';
import { withChrome, wait } from './chrome.mjs';

const data = async (rel, type) => `data:${type};base64,${(await readFile(new URL(`../assets/${rel}`, import.meta.url))).toString('base64')}`;
const [font, icon, shot] = await Promise.all([data('fonts/geist.woff2', 'font/woff2'), data('images/icon-512.png', 'image/png'), data('images/app-question.webp', 'image/webp')]);
const html = `<style>@font-face{font-family:G;src:url(${font});font-weight:100 900}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:G,sans-serif;color:#11152a;background:linear-gradient(115deg,#eef0f8 0,#e6e9f5 55%,#dbe8ea 100%)}
main{position:absolute;left:72px;top:64px;width:620px}.b{display:flex;align-items:center;gap:16px;font-size:30px;font-weight:600}.b img{width:56px;border-radius:13px}h1{margin-top:74px;font-size:74px;line-height:1.04;letter-spacing:-.035em;font-weight:640}p{margin-top:28px;font-size:30px;line-height:1.38;color:#474d66}
.p{position:absolute;width:318px;border-radius:38px;border:9px solid #171a2c;overflow:hidden;box-shadow:0 30px 70px rgba(20,24,60,.28)}.p img{display:block;width:100%}.one{right:72px;top:74px}</style>
<main><div class="b"><img src="${icon}" alt="">DailyReasoning</div><h1>Every answer shows its method.</h1><p>Aptitude and reasoning practice for exams, campus tests and school. Hindi and English.</p></main><div class="p one"><img src="${shot}" alt=""></div>`;
await withChrome(async ({ tab }) => {
  const t = await tab({ width: 1200, height: 630 });
  await t.open('about:blank');
  await t.run(`document.documentElement.innerHTML=${JSON.stringify(html)};Promise.all([document.fonts.load('600 20px G'),...[...document.images].map(i=>i.decode())]).then(()=>1)`);
  await wait(300);
  const { data: png } = await t.S('Page.captureScreenshot', { format: 'png' });
  await writeFile(new URL('../assets/images/og.png', import.meta.url), Buffer.from(png, 'base64'));
});
console.log('Saved assets/images/og.png (1200 x 630)');
