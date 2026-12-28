(() => {
  'use strict';

  // ---- Theme persistence ----
  const themeKey = 'dr.site.theme';
  const body = document.body;
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add('theme-midnight');
  }
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const updateThemeIcon = () => {
    if (!themeBtn) return;
    const isDark = body.classList.contains('theme-midnight');
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('title', isDark ? 'Light mode' : 'Dark mode');
    themeBtn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  };
  updateThemeIcon();
  themeBtn?.addEventListener('click', () => {
    body.classList.toggle('theme-midnight');
    localStorage.setItem(themeKey, body.classList.contains('theme-midnight') ? 'dark' : 'light');
    updateThemeIcon();
    themeBtn.classList.remove('spinning');
    void themeBtn.offsetWidth;
    themeBtn.classList.add('spinning');
  });

  // ---- Mobile menu ----
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  menuBtn?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (navLinks?.classList.contains('open') && !e.target.closest('.site-header')) {
      navLinks.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  // ---- Reading progress bar ----
  const progressFill = document.querySelector('.read-progress-fill');
  if (progressFill) {
    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      progressFill.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // ---- Active Table of Contents highlighting ----
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  if (tocLinks.length) {
    const targets = tocLinks
      .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove('active'));
            const match = tocLinks.find((l) => l.getAttribute('href') === '#' + entry.target.id);
            match?.classList.add('active');
          }
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 }
    );
    targets.forEach((t) => observer.observe(t));
  }

  // ---- Live search + category filter (Blogs, Exams, Formula Sheets) ----
  const filterRoot = document.querySelector('[data-filter-root]');
  if (filterRoot) {
    const searchInput = filterRoot.querySelector('[data-filter-search]');
    const chips = Array.from(filterRoot.querySelectorAll('[data-filter-chip]'));
    const items = Array.from(filterRoot.querySelectorAll('[data-filter-item]'));
    const emptyState = filterRoot.querySelector('[data-empty-state]');
    const countLabel = filterRoot.querySelector('[data-filter-count]');
    let activeCat = 'all';

    const applyFilter = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let shown = 0;
      for (const item of items) {
        const cats = (item.getAttribute('data-cat') || '').toLowerCase().split(/\s+/);
        const text = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
        const catOk = activeCat === 'all' || cats.includes(activeCat);
        const qOk = !q || text.includes(q);
        const show = catOk && qOk;
        item.style.display = show ? '' : 'none';
        if (show) shown += 1;
      }
      if (emptyState) emptyState.style.display = shown === 0 ? 'block' : 'none';
      if (countLabel) countLabel.textContent = `Showing ${shown} of ${items.length}`;
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCat = (chip.getAttribute('data-filter-chip') || 'all').toLowerCase();
        chips.forEach((c) => c.classList.toggle('active', c === chip));
        applyFilter();
      });
    });
    searchInput?.addEventListener('input', applyFilter);
    const urlQ = new URLSearchParams(window.location.search).get('q');
    if (urlQ && searchInput) {
      searchInput.value = urlQ.slice(0, 120);
    }
    applyFilter();
  }

  // ---- Copy formula buttons ----
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-formula]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy-formula') || '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const orig = btn.textContent;
    btn.classList.add('copied');
    btn.textContent = 'Copied!';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = orig;
    }, 1500);
  });

  // ---- Print formula sheet button ----
  document.querySelectorAll('[data-print-page]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // ---- Header shadow on scroll + Floating Back-to-Top button ----
  const header = document.querySelector('.site-header');
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.title = 'Back to top';
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const onScrollUi = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 12);
    topBtn.classList.toggle('show', y > 420);
  };
  window.addEventListener('scroll', onScrollUi, { passive: true });
  onScrollUi();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Scroll-reveal stagger (progressive enhancement) ----
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim');
    const revealTargets = Array.from(
      document.querySelectorAll('.stat-card, .world-card, .shot-item, .cta-band, section .card, .formula-sheet-card, .glossary-card, .mcq-card')
    ).filter((el) => !el.closest('.hero') && !el.closest('.site-header') && !el.closest('.site-footer'));

    // Stagger siblings smoothly inside grids
    revealTargets.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const idx = Array.from(parent.children).indexOf(el);
      if (idx >= 0) el.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 275)}ms`);
      el.setAttribute('data-reveal', '');
    });

    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.06 }
    );
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('in-view');
      } else {
        revealObs.observe(el);
      }
    });
    // Safety fallback so nothing can ever remain hidden after fast scroll jumps
    setTimeout(() => revealTargets.forEach((el) => el.classList.add('in-view')), 1600);
  }

  // ---- Animated count-up for homepage stat cards ----
  const statVals = Array.from(document.querySelectorAll('.stat-val'));
  if (!reduceMotion && statVals.length && 'IntersectionObserver' in window) {
    const animateNum = (el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,]+)([^\d]*)$/);
      if (!match) return;
      const target = parseInt(match[1].replace(/,/g, ''), 10);
      const suffix = match[2] || '';
      if (!target || target <= 0) return;
      const dur = 920;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
        el.textContent = current.toLocaleString('en-US') + suffix;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
    };
    const statObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateNum(e.target);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statVals.forEach((el) => statObs.observe(el));
  }

  // ---- Subtle 3D mouse parallax on hero 3-phone showcase (desktop pointer only) ----
  const showcase = document.querySelector('.phone-showcase');
  if (!reduceMotion && showcase && window.matchMedia('(pointer: fine)').matches) {
    const mainPhone = showcase.querySelector('.phone-frame');
    const leftPhone = showcase.querySelector('.phone-float-left');
    const rightPhone = showcase.querySelector('.phone-float-right');
    showcase.addEventListener('pointermove', (e) => {
      const r = showcase.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      showcase.classList.add('is-tilting');
      if (mainPhone) {
        mainPhone.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg) translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }
      if (leftPhone) {
        leftPhone.style.transform = `rotate(${(-7 + nx * 4).toFixed(2)}deg) translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
      }
      if (rightPhone) {
        rightPhone.style.transform = `rotate(${(7 + nx * 4).toFixed(2)}deg) translate3d(${(-nx * 12).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
      }
    });
    showcase.addEventListener('pointerleave', () => {
      showcase.classList.remove('is-tilting');
      if (mainPhone) mainPhone.style.transform = '';
      if (leftPhone) leftPhone.style.transform = '';
      if (rightPhone) rightPhone.style.transform = '';
    });
  }

  // ---- Cursor-follow spotlight glow on cards (desktop pointer only) ----
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const spotCards = Array.from(document.querySelectorAll('.card, .stat-card, .world-card, .glossary-card, .mcq-card'));
    spotCards.forEach((c) => c.classList.add('spotlight-card'));
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest?.('.spotlight-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    }, { passive: true });
  }

  // ---- Tactile click ripple on buttons, chips & quiz options ----
  if (!reduceMotion) {
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest?.('.btn, .chip, .quiz-opt, .back-to-top');
      if (!target) return;
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const rip = document.createElement('span');
      rip.className = 'dr-ripple';
      rip.style.width = `${size}px`;
      rip.style.height = `${size}px`;
      rip.style.left = `${e.clientX - r.left - size / 2}px`;
      rip.style.top = `${e.clientY - r.top - size / 2}px`;
      target.appendChild(rip);
      rip.addEventListener('animationend', () => rip.remove(), { once: true });
      setTimeout(() => rip.remove(), 650);
    });
  }

  // ---- Mobile collapsible footer accordions (<= 640px, progressive enhancement) ----
  const footer = document.querySelector('.site-footer');
  if (footer) {
    const cols = Array.from(footer.querySelectorAll('.footer-col'));
    const mq = window.matchMedia('(max-width: 640px)');
    const syncFooterMode = () => {
      if (mq.matches) {
        footer.classList.add('js-footer-acc');
        cols.forEach((col, idx) => {
          const h3 = col.querySelector('h3');
          if (!h3 || h3.querySelector('.footer-col-btn')) return;
          const label = h3.textContent.trim();
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'footer-col-btn';
          btn.textContent = label;
          btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
          if (idx === 0) col.classList.add('is-open');
          btn.addEventListener('click', () => {
            const open = col.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', String(open));
          });
          h3.textContent = '';
          h3.style.marginBottom = '0';
          h3.appendChild(btn);
        });
      } else {
        footer.classList.remove('js-footer-acc');
        cols.forEach((col) => {
          const btn = col.querySelector('.footer-col-btn');
          if (!btn) return;
          const h3 = col.querySelector('h3');
          if (h3) {
            h3.textContent = btn.textContent;
            h3.style.marginBottom = '';
          }
          col.classList.remove('is-open');
        });
      }
    };
    syncFooterMode();
    mq.addEventListener?.('change', syncFooterMode);
  }
})();
