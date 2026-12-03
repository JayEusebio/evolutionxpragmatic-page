(() => {
  'use strict';

  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const peso = n => '₱' + Math.round(n).toLocaleString('en-US');

  /* ---------------- data ---------------- */
  // Rebate levels, from the official chart.
  const TIERS = [
    { key: 'economy',  name: 'Economy Class',   pct: 0.10, max: 2500 },
    { key: 'premium',  name: 'Premium Economy', pct: 0.15, max: 3500 },
    { key: 'business', name: 'Business Class',  pct: 0.20, max: 5000 },
    { key: 'first',    name: 'First Class',     pct: 0.25, max: 7500 },
    { key: 'jet',      name: 'Private Jet',     pct: 0.30, max: 15000 },
  ];
  const MIN_TURNOVER = 500;
  // Eligible live tables (Evolution + Pragmatic Play Live): the portrait art the promo page's own widget uses.
  const GAMES = [
    ['Speed Baccarat A', 'Evolution', 'speed-baccarat-a.webp'],
    ['Chinese Speed Baccarat 1', 'Pragmatic Play', 'chinese-speed-baccarat-1.webp'],
    ['No Commission Baccarat', 'Evolution', 'no-commission-baccarat.webp'],
    ['FTN Speed Baccarat', 'Pragmatic Play', 'ftn-speed-baccarat.webp'],
    ['Perya Speed Baccarat 1', 'Evolution', 'perya-speed-baccarat-1.webp'],
    ['Dragon Tiger', 'Evolution', 'dragon-tiger.webp'],
    ['Korean Speed Baccarat 2', 'Pragmatic Play', 'korean-speed-baccarat-2.webp'],
    ['Crazy Time', 'Evolution', 'crazy-time.webp'],
    ['Perya Super Color Game', 'Evolution', 'perya-super-color-game.webp'],
    ['Perya Speed Baccarat 3', 'Evolution', 'perya-speed-baccarat-3.webp'],
    ['XXXtreme Lightning Baccarat', 'Evolution', 'xxxtreme-lightning-baccarat.webp'],
    ['Color Game Bonanza', 'Pragmatic Play', 'color-game-bonanza.webp'],
    ['Sweet Bonanza CandyLand', 'Pragmatic Play', 'sweet-bonanza-candyland.webp'],
    ['Funky Time', 'Evolution', 'funky-time.webp'],
    ['Craps', 'Evolution', 'craps.webp'],
    ['FTN Baccarat', 'Pragmatic Play', 'ftn-baccarat.webp'],
    ['Money Time', 'Pragmatic Play', 'money-time.webp'],
    ['Treasure Island', 'Pragmatic Play', 'treasure-island.webp'],
    ['Perya Speed Baccarat 4', 'Evolution', 'perya-speed-baccarat-4.webp'],
    ['Japanese Speed Baccarat 1', 'Pragmatic Play', 'japanese-speed-baccarat-1.webp'],
    ['Super Sic Bo', 'Evolution', 'super-sic-bo.webp'],
    ['Lightning Dragon Tiger', 'Evolution', 'lightning-dragon-tiger.webp'],
    ['Korean Speed Baccarat 3', 'Pragmatic Play', 'korean-speed-baccarat-3.webp'],
  ];

  /* ---------------- reveal on scroll ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  const observe = el => io.observe(el);

  /* ---------------- tickers: two copies so the loop is seamless ---------------- */
  $$('[data-ticker]').forEach(t => { t.innerHTML += t.innerHTML; });

  /* ---------------- headings: each word rises out of its own line ---------------- */
  $$('[data-rise]').forEach(el => {
    let n = 0;
    el.childNodes.forEach(node => {
      if (node.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(' '); return; }
        const w = document.createElement('span');
        w.className = 'w';
        w.innerHTML = '<span></span>';
        w.firstChild.textContent = p;
        w.style.setProperty('--n', n++);
        frag.append(w);
      });
      node.replaceWith(frag);
    });
    observe(el);
  });

  /* ---------------- statement: words light up as it scrolls through the screen ---------------- */
  const statement = $('[data-statement]');
  if (statement) {
    const walker = document.createTreeWalker(statement, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('.pill')) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(p); return; }
        const s = document.createElement('span');
        s.className = 'wd';
        s.textContent = p;
        frag.append(s);
      });
      node.replaceWith(frag);
    });
    // words and pills, in reading order
    const units = $$('.wd, .pill', statement);
    if (reduceMotion) units.forEach(u => u.classList.add('on'));
    else {
      let raf = 0;
      const paint = () => {
        raf = 0;
        const r = statement.getBoundingClientRect(), vh = innerHeight;
        // 0 when the top reaches 85% of the screen, 1 when the bottom reaches 55%
        const k = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        const lit = Math.round(k * units.length);
        units.forEach((u, i) => u.classList.toggle('on', i < lit));
      };
      addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
      addEventListener('resize', paint);
      paint();
    }
  }

  /* ---------------- fade-ups and dealt cards ---------------- */
  $$('.lead__foot, .calc, .tags, .fact, .row, .app__card, .link').forEach(el => { el.classList.add('rv'); observe(el); });
  $$('[data-deal]').forEach(observe);

  /* ---------------- rebate calculator ---------------- */
  // The slider runs on a log scale from ₱500 to ₱5,000,000, so small and big players both get fine control.
  const range = $('[data-turnover]');
  const out = $('[data-turnover-out]');
  const list = $('[data-tiers]');
  const LO = MIN_TURNOVER, HI = 5e6;
  const toTurnover = v => {
    const raw = LO * Math.pow(HI / LO, v / 1000);
    const step = raw < 1e4 ? 100 : raw < 1e5 ? 1000 : raw < 1e6 ? 5000 : 50000;
    return Math.round(raw / step) * step;
  };
  const short = n => n >= 1000 ? '₱' + (n / 1000).toLocaleString('en-US') + 'K' : peso(n);
  list.innerHTML = TIERS.map((t, i) => `
    <li class="tier${i === TIERS.length - 1 ? ' tier--top' : ''}">
      <span class="tier__no">0${i + 1}</span>
      <div class="tier__main">
        <h3 class="tier__name"><img class="tier__ico" src="assets/tier-${t.key}.webp" alt="" width="44" height="44">${t.name}</h3>
        <div class="tier__pills"><span>${t.pct.toFixed(2)}% rebate</span><span>Max ${short(t.max)} / day</span><span class="tier__cap">Max reached</span></div>
      </div>
      <div class="tier__pay"><small>You get</small><b data-pay>₱0</b></div>
      <span class="tier__bar" aria-hidden="true"><i></i></span>
    </li>`).join('');
  const rows = $$('.tier', list);
  const update = () => {
    const turnover = toTurnover(+range.value);
    out.textContent = peso(turnover);
    range.setAttribute('aria-valuetext', peso(turnover) + ' daily turnover');
    range.style.setProperty('--p', (range.value / 10) + '%');
    TIERS.forEach((t, i) => {
      const pay = turnover < MIN_TURNOVER ? 0 : Math.min(t.max, turnover * t.pct / 100);
      rows[i].classList.toggle('is-max', pay >= t.max);
      rows[i].querySelector('[data-pay]').textContent = peso(pay);
      rows[i].querySelector('.tier__bar i').style.setProperty('--w', (pay / t.max).toFixed(3));
    });
  };
  range.addEventListener('input', update);
  update();

  /* ---------------- live casino games: two endless rows, opposite directions ---------------- */
  const marquee = $('[data-games]');
  const card = ([title, provider, file], hidden) => `
    <a class="game" href="https://ph.747.live/live-casino" aria-label="${title} by ${provider}"${hidden ? ' tabindex="-1"' : ''}>
      <img src="assets/games/${file}" alt="" width="400" height="600" loading="lazy">
      <span class="game__live">Live</span>
    </a>`;
  // Three copies per row, so the loop never shows a gap even on wide screens; only the first is announced.
  const row = (games, dir) => `
    <div class="marquee__row marquee__row--${dir}">
      <div class="marquee__track">
        ${[0, 1, 2].map(k => `<div class="marquee__set"${k ? ' aria-hidden="true"' : ''}>${games.map(g => card(g, k)).join('')}</div>`).join('')}
      </div>
    </div>`;
  marquee.innerHTML = row(GAMES.filter((_, i) => i % 2 === 0), 'left') + row(GAMES.filter((_, i) => i % 2 === 1), 'right');
  observe(marquee);
  // hold a row still while the player touches it
  $$('.marquee__row', marquee).forEach(r => {
    r.addEventListener('pointerdown', () => r.classList.add('is-held'));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => r.addEventListener(ev, () => r.classList.remove('is-held')));
  });

  /* ---------------- gauge ticks ---------------- */
  const ticks = $('.gauge__ticks');
  if (ticks) {
    ticks.innerHTML = Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI * (1 - i / 8), r1 = 70, r2 = 76;
      return `<line x1="${(110 + r1 * Math.cos(a)).toFixed(1)}" y1="${(112 - r1 * Math.sin(a)).toFixed(1)}" x2="${(110 + r2 * Math.cos(a)).toFixed(1)}" y2="${(112 - r2 * Math.sin(a)).toFixed(1)}"/>`;
    }).join('');
  }

  /* ---------------- countdown to 10:00 GMT+8 ---------------- */
  const cds = $$('[data-countdown]');
  const tick = () => {
    const now = Date.now();
    const t = new Date(now);
    t.setUTCHours(2, 0, 0, 0); // 10:00 in GMT+8
    if (t.getTime() <= now) t.setUTCDate(t.getUTCDate() + 1);
    let s = Math.floor((t.getTime() - now) / 1000);
    const h = String(Math.floor(s / 3600)).padStart(2, '0'); s %= 3600;
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    cds.forEach(el => { el.textContent = `${h}:${m}:${String(s % 60).padStart(2, '0')}`; });
  };
  tick(); setInterval(tick, 1000);

  /* ---------------- depth: banner drifts slower than the page, 3D art floats against the scroll ---------------- */
  if (!reduceMotion) {
    const bannerImg = $('.topbanner img');
    const floats = $$('[data-float]');
    let raf = 0;
    const frame = () => {
      raf = 0;
      const y = scrollY, vh = innerHeight;
      if (bannerImg && y < bannerImg.offsetHeight) bannerImg.style.transform = `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0)`;
      floats.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const k = (r.top + r.height / 2 - vh / 2) / vh; // -0.5 .. 0.5 while on screen
        el.style.transform = `translate3d(0, ${(k * -50).toFixed(1)}px, 0) rotate(${(k * -10).toFixed(2)}deg)`;
      });
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    frame();
  }

  /* ---------------- footer: link groups are accordions on mobile, open columns on desktop ---------------- */
  const wide = matchMedia('(min-width: 1000px)');
  const syncFooter = () => { if (wide.matches) $$('.fgroups details').forEach(d => { d.open = true; }); };
  syncFooter();
  wide.addEventListener('change', syncFooter);

  /* ---------------- menu sheet ---------------- */
  const sheet = $('#sheet');
  const panel = $('.sheet__panel', sheet);
  let opener = null;
  const openSheet = focusSearch => {
    opener = document.activeElement;
    sheet.hidden = false;
    sheet.classList.remove('is-closing');
    sheet.classList.add('is-open');
    document.body.classList.add('no-scroll');
    setTimeout(() => (focusSearch ? $('input', sheet) : $('.icon-btn[data-close-sheet]', sheet)).focus(), 60);
  };
  const closeSheet = () => {
    if (sheet.hidden) return;
    sheet.classList.add('is-closing');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { sheet.hidden = true; sheet.classList.remove('is-open', 'is-closing'); opener && opener.focus(); }, reduceMotion ? 0 : 240);
  };
  $$('[data-open-sheet]').forEach(b => b.addEventListener('click', () => openSheet(b.getAttribute('aria-label') === 'Search games')));
  $$('[data-close-sheet]', sheet).forEach(b => b.addEventListener('click', closeSheet));
  addEventListener('keydown', e => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = $$('a, button, input', sheet).filter(el => el.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  // swipe the sheet down to close
  let y0 = null;
  panel.addEventListener('touchstart', e => { if (panel.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  panel.addEventListener('touchmove', e => {
    if (y0 === null) return;
    const dy = e.touches[0].clientY - y0;
    if (dy > 0) panel.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  panel.addEventListener('touchend', e => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0;
    panel.style.transform = '';
    y0 = null;
    if (dy > 90) closeSheet();
  });
})();
