// Open the bundle from an isolated folder with every network request blocked; report anything that fails.
const { chromium } = require('playwright-core');
(async () => {
  const file = process.argv[2];
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const out = {};
  for (const [w, h, mob] of [[390, 844, 1], [1440, 900, 0]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!mob, hasTouch: !!mob });
    const net = [];
    await ctx.route('**/*', r => { const u = r.request().url(); if (u.startsWith('file:') || u.startsWith('data:')) return r.continue(); net.push(u.slice(0, 80)); r.abort(); });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///' + file, { waitUntil: 'load' });
    const total = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(80); }
    await p.waitForTimeout(800);
    const r = await p.evaluate(async () => {
      const imgs = [...document.images]; imgs.forEach(i => { i.loading = 'eager'; });
      await Promise.all(imgs.map(i => i.complete ? 0 : Promise.race([i.decode().catch(() => 0), new Promise(r => setTimeout(r, 4000))])));
      await document.fonts.ready;
      return {
        images: imgs.length, broken: imgs.filter(i => !i.naturalWidth).map(i => i.className || i.alt).slice(0, 5),
        fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family).filter((v, i, a) => a.indexOf(v) === i),
        games: document.querySelectorAll('.game').length, levels: document.querySelectorAll('.col').length,
      };
    });
    out[w] = { ...r, blockedRequests: net, errors: errs };
    await ctx.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
