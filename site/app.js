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

  /* ---------------- fade-ups ---------------- */
  $$('.lead__foot, .calc, .tags, .fact, .tc, .app__card, .link').forEach(el => { el.classList.add('rv'); observe(el); });

  /* ---------------- additional terms: expandable card ---------------- */
  const tc = $('[data-tc]');
  if (tc) {
    const btn = $('.tc__btn', tc), label = $('span', btn), body = $('.tc__body', tc);
    const set = open => {
      btn.setAttribute('aria-expanded', String(open));
      tc.classList.toggle('is-open', open);
      label.textContent = open ? 'Hide the terms' : 'Read the terms';
      body.inert = !open;
    };
    set(false);
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      set(open);
      // closing from below the card: bring its header back into view
      if (!open && tc.getBoundingClientRect().top < 0) tc.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* ---------------- how it works: a path drawn through the three stops as you scroll ---------------- */
  const path = $('[data-path]');
  if (path) {
    const svg = $('.path__line', path);
    const track = $('.path__track', path);
    const ink = $('.path__ink', path);
    const steps = $$('.step', path);
    let stops = [];
    // An S-curve from the top centre, through the middle of each illustration, down to the bottom centre.
    const layout = () => {
      const box = path.getBoundingClientRect();
      const pts = [[box.width / 2, 0]].concat(steps.map(s => {
        const r = $('.step__stop', s).getBoundingClientRect();
        return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
      }), [[box.width / 2, box.height]]);
      stops = pts.slice(1, -1).map(p => p[1] / box.height);
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dy = (y1 - y0) * 0.55;
        d += ` C${x0.toFixed(1)} ${(y0 + dy).toFixed(1)} ${x1.toFixed(1)} ${(y1 - dy).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      svg.setAttribute('viewBox', `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
      track.setAttribute('d', d);
      ink.setAttribute('d', d);
    };
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = path.getBoundingClientRect();
      // the pen sits at 75% of the screen height
      const k = reduceMotion ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
      path.style.setProperty('--k', k.toFixed(4));
      steps.forEach((s, i) => s.classList.toggle('on', k >= stops[i] - 0.08));
    };
    const relayout = () => { layout(); draw(); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
    addEventListener('resize', relayout);
    $$('img', path).forEach(img => img.complete || img.addEventListener('load', relayout, { once: true }));
    relayout();
  }

  /* ---------------- rebate levels: turnover slider, a column per level, and the picked level's card ---------------- */
  // The slider runs on a log scale from ₱500 to ₱5,000,000, so small and big players both get fine control.
  const range = $('[data-turnover]');
  const out = $('[data-turnover-out]');
  const colsEl = $('[data-cols]');
  const pick = $('[data-pick]');
  const LO = MIN_TURNOVER, HI = 5e6;
  const toTurnover = v => {
    const raw = LO * Math.pow(HI / LO, v / 1000);
    const step = raw < 1e4 ? 100 : raw < 1e5 ? 1000 : raw < 1e6 ? 5000 : 50000;
    return Math.round(raw / step) * step;
  };
  const short = n => '₱' + (n / 1000).toLocaleString('en-US') + 'K';
  const shortName = n => n.replace(' Class', '').replace('Premium Economy', 'Premium');
  colsEl.innerHTML = TIERS.map((t, i) => `
    <button class="col" type="button" role="radio" aria-checked="false" style="--i:${i};--h:${(0.34 + i * 0.165).toFixed(3)}"
      aria-label="${t.name}: ${t.pct.toFixed(2)}% rebate, maximum ${peso(t.max)} a day">
      <img class="col__ico" src="assets/tier-${t.key}.webp" alt="" width="44" height="44">
      <span class="col__pct">${t.pct.toFixed(2)}%</span>
      <span class="col__bar"><span class="col__fill"></span><span class="col__max">${short(t.max)}</span></span>
      <span class="col__name">${shortName(t.name)}</span>
    </button>`).join('');
  const cols = $$('.col', colsEl);
  observe($('.climb'));
  // opens on Level 1 and stays there until the player taps another level (no auto-walk to the top level)
  let picked = 0, turnover = 0;
  const payFor = t => turnover < MIN_TURNOVER ? 0 : Math.min(t.max, turnover * t.pct / 100);
  const renderPick = swap => {
    const t = TIERS[picked], pay = payFor(t);
    cols.forEach((c, k) => { c.setAttribute('aria-checked', String(k === picked)); c.tabIndex = k === picked ? 0 : -1; });
    pick.innerHTML = `
      <div class="pick__top">
        <img class="pick__ico" src="assets/tier-${t.key}.webp" alt="" width="56" height="56">
        <div><p class="pick__k">Level ${picked + 1} of 5</p><h3 class="pick__name">${t.name}</h3></div>
      </div>
      <div class="pick__stats">
        <div><small>Rebate</small><b>${t.pct.toFixed(2)}%</b></div>
        <div><small>Max / day</small><b>${peso(t.max)}</b></div>
        <div class="pick__pay"><small>You get</small><b>${peso(pay)}</b></div>
      </div>
      <div class="pick__meter" aria-hidden="true"><i style="--w:${(pay / t.max).toFixed(3)}"></i></div>
      <p class="pick__note">${turnover < MIN_TURNOVER ? 'Rebate starts from ₱500 daily turnover.' : pay >= t.max ? 'Daily maximum reached at this level.' : `${peso(pay)} of the ${peso(t.max)} daily maximum.`}</p>`;
    if (swap) { pick.classList.remove('swap'); void pick.offsetWidth; pick.classList.add('swap'); }
  };
  const update = () => {
    turnover = toTurnover(+range.value);
    out.textContent = peso(turnover);
    range.setAttribute('aria-valuetext', peso(turnover) + ' daily turnover');
    range.style.setProperty('--p', (range.value / 10) + '%');
    TIERS.forEach((t, i) => {
      const w = payFor(t) / t.max;
      cols[i].querySelector('.col__fill').style.setProperty('--w', w.toFixed(3));
      cols[i].classList.toggle('is-max', w >= 1);
    });
    renderPick(false);
  };
  cols.forEach((c, i) => c.addEventListener('click', () => { picked = i; renderPick(true); }));
  colsEl.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    picked = (picked + d + TIERS.length) % TIERS.length;
    renderPick(true); cols[picked].focus();
  });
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

  /* top nav bar (live ph.747.live header): "Tournaments" only opens its menu, the theme switch flips, search needs a query */
  (function(){
    var lh = document.getElementById('lh');
    if (!lh) return;
    lh.querySelectorAll('.lh__link[href="#"]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); }); });
    var theme = lh.querySelector('.lh__theme');
    theme.addEventListener('click', function(){
      var dark = theme.getAttribute('aria-pressed') !== 'true';
      theme.setAttribute('aria-pressed', dark);
      theme.setAttribute('aria-label', dark ? 'Dark mode' : 'Light mode');
    });
    var form = lh.querySelector('.lh__search');
    form.addEventListener('submit', function(e){ if (!form.search.value.trim()) e.preventDefault(); });
  })();
})();
