// A real question from the app that can be answered on the page. Used on the home page, in exam guides and in posts.
import { APP } from './facts.mjs';
import { esc, figure } from './templates.mjs';

export function askBlock({ prefix, topics = null, start = 0, figures = true }) {
  const list = (topics ? topics.map((id) => APP.tries.find((t) => t.id === id)) : APP.tries).filter(Boolean);
  if (!list.length) return '';
  // Each page starts at its own question, so two pages do not open with the same one.
  const pool = list.map((t) => { const by = start % t.questions.length; return { n: t.name, f: figures ? figure(t.figure) : '', q: [...t.questions.slice(by), ...t.questions.slice(0, by)] }; });
  const q = pool[0].q[0], rows = q.c.some((c) => c.length > 22);
  return `<div class="ask" data-ask>
${pool.length > 1 ? `<div class="ask-tabs" role="group" aria-label="Choose a topic">${pool.map((t, i) => `<button type="button" data-topic="${i}" aria-pressed="${i === 0}">${esc(t.n)}</button>`).join('')}</div>` : ''}
<div class="smoke ask-card"><div class="ask-top"><p class="ask-kind" data-kind>${esc(pool[0].n)}</p><p class="ask-q${q.q.length > 120 ? ' long' : ''}" data-q>${esc(q.q)}</p><div data-figure>${pool[0].f}</div></div>
<div class="ask-sheet${rows ? ' rows' : ''}" data-sheet>${q.c.map((c, i) => `<button type="button" data-choice="${i}"><i aria-hidden="true">${'ABCD'[i]}</i><span>${esc(c)}</span></button>`).join('')}</div>
<div class="ask-after" data-after aria-live="polite"><p class="ask-note">Choose an answer. The method comes next.</p></div>
<noscript><p class="ask-after">Answer: ${esc(q.c[q.a])}. ${esc(q.e)}</p></noscript></div>
<template data-next><div class="btn-row"><button type="button" class="btn btn-white btn-sm" data-more>Next question</button><a class="quiet" href="${prefix}app/">Keep going in the app</a></div></template>
<script type="application/json" data-pool>${JSON.stringify(pool).replace(/</g, '\\u003c')}</script></div>`;
}
