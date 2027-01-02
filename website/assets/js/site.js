/* What moves on the site. Every page can be read in full without this file. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Light or dark: the device decides until the visitor chooses.
  for (const b of $$('[data-theme-toggle]')) b.addEventListener('click', () => {
    const root = document.documentElement, dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('dr.site.theme', root.dataset.theme); } catch {}
  });

  // Menu on a phone.
  const menu = $('[data-menu-toggle]'), nav = $('#site-nav');
  const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', (e) => { if (nav?.classList.contains('open') && !e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav?.classList.contains('open')) { setMenu(false); menu.focus(); } });

  // The question on the home page.
  const ask = $('[data-ask]');
  if (ask) {
    const pool = JSON.parse($('[data-pool]', ask).textContent), sheet = $('[data-sheet]', ask), after = $('[data-after]', ask), next = $('[data-next]', ask);
    const place = pool.map(() => 0);
    let topic = 0, right = 0, done = 0;
    const text = (el, value) => { el.textContent = value; };
    const show = (focus) => {
      const t = pool[topic], q = t.q[place[topic] % t.q.length];
      text($('[data-kind]', ask), t.n); text($('[data-q]', ask), q.q);
      $('[data-q]', ask).classList.toggle('long', q.q.length > 120);
      $('[data-figure]', ask).innerHTML = t.f;
      sheet.classList.toggle('rows', q.c.some((c) => c.length > 22));
      sheet.replaceChildren(...q.c.map((c, i) => {
        const b = document.createElement('button'), k = document.createElement('i'), s = document.createElement('span');
        b.type = 'button'; b.dataset.choice = i; k.setAttribute('aria-hidden', 'true'); text(k, 'ABCD'[i]); text(s, c); b.append(k, s);
        return b;
      }));
      const note = document.createElement('p');
      note.className = 'ask-note'; text(note, done ? `${right} right out of ${done} so far.` : 'Choose an answer. The method comes next.');
      after.replaceChildren(note);
      if (focus) $('button', sheet).focus({ preventScroll: true });
    };
    sheet.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const t = pool[topic], q = t.q[place[topic] % t.q.length], ok = +b.dataset.choice === q.a;
      done++; if (ok) right++;
      $$('button', sheet).forEach((x, i) => { x.disabled = true; if (i === q.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      const v = document.createElement('p'), m = document.createElement('p');
      v.className = 'verdict'; text(v, ok ? 'Right.' : `Not this time. It is ${'ABCD'[q.a]}, ${q.c[q.a]}.`);
      m.className = 'method'; text(m, q.e);
      after.replaceChildren(v, m, next.content.cloneNode(true));
    });
    after.addEventListener('click', (e) => { if (e.target.closest('[data-more]')) { place[topic]++; show(true); } });
    $$('[data-topic]', ask).forEach((b, i) => b.addEventListener('click', () => {
      topic = i; $$('[data-topic]', ask).forEach((x, j) => x.setAttribute('aria-pressed', String(i === j))); show();
    }));
  }

  // The contents list marks the part that is being read.
  const links = $$('.toc a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id)); }, { rootMargin: '-90px 0px -65% 0px' });
    new Set(links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).values()).forEach((el) => el && seen.observe(el));
  }

  // Search, topic and language on the lists.
  const list = $('[data-filter-root]');
  if (list) {
    const search = $('[data-filter-search]', list), chips = $$('[data-filter-chip]', list), langs = $$('[data-filter-lang]', list), items = $$('[data-filter-item]', list), empty = $('[data-empty-state]', list), count = $('[data-filter-count]', list);
    const ask = new URLSearchParams(location.search);
    let cat = 'all', lang = langs.length && ['hi', 'en'].includes(ask.get('lang')) ? ask.get('lang') : 'all';
    const apply = () => {
      const q = (search?.value || '').trim().toLowerCase();
      let n = 0;
      for (const item of items) {
        const ok = (cat === 'all' || (item.dataset.cat || '').split(' ').includes(cat)) && (lang === 'all' || item.dataset.lang === lang) && (!q || (item.dataset.search || item.textContent).toLowerCase().includes(q));
        item.hidden = !ok; if (ok) n++;
      }
      chips.forEach((c) => { c.classList.toggle('active', c.dataset.filterChip === cat); c.setAttribute('aria-pressed', String(c.dataset.filterChip === cat)); });
      langs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filterLang === lang)));
      list.classList.toggle('filtered', cat !== 'all' || lang !== 'all' || !!q);
      $$('[data-filter-group]', list).forEach((g) => { g.hidden = !$$('[data-filter-item]', g).some((i) => !i.hidden); });
      if (empty) empty.style.display = n ? 'none' : 'block';
      if (count) count.textContent = n === items.length ? '' : `${n} of ${items.length}`;
    };
    chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.filterChip; apply(); }));
    langs.forEach((b) => b.addEventListener('click', () => { lang = b.dataset.filterLang; apply(); }));
    search?.addEventListener('input', apply);
    if (ask.get('q') && search) search.value = ask.get('q').slice(0, 120);
    apply();
  }

  // A solved question: a tap on an option marks it and opens the method.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.mcq-opts [data-pick]'), card = b?.closest('[data-right]');
    if (!card || b.disabled) return;
    $$('[data-pick]', card).forEach((x) => { x.disabled = true; if (x.dataset.pick === card.dataset.right) x.classList.add('right'); });
    if (b.dataset.pick !== card.dataset.right) b.classList.add('wrong');
    const more = $('details', card);
    more.open = true; $('summary', more).focus({ preventScroll: true });
  });

  document.addEventListener('click', async (e) => {
    const copy = e.target.closest('[data-copy-formula]');
    if (copy) {
      try { await navigator.clipboard.writeText(copy.dataset.copyFormula); } catch { return; }
      const was = copy.textContent; copy.classList.add('copied'); copy.textContent = 'Copied';
      setTimeout(() => { copy.classList.remove('copied'); copy.textContent = was; }, 1500);
    }
    if (e.target.closest('[data-print-page]')) print();
  });
})();
