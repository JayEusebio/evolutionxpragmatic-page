  /* ---------------- fade-ups ---------------- */
  $$('.lead__foot, .calc, .tags, .fact, .row, .app__card, .link').forEach(el => { el.classList.add('rv'); observe(el); });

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
      // the pen sits at 60% of the screen height
      const k = reduceMotion ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      path.style.setProperty('--k', k.toFixed(4));
      steps.forEach((s, i) => s.classList.toggle('on', k >= stops[i] - 0.04));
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
  let picked = TIERS.length - 1, turnover = 0;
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

