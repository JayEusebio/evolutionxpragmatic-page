const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const file = require('url').pathToFileURL(path.resolve('../../_shots/solo/747LIVE-Live-Casino-Rebate.html')).href;
  for (const [w, h, m] of [[390, 844, true], [1440, 900, false]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, deviceScaleFactor: 1 });
    await ctx.route(/^https?:/, r => r.abort());           // offline: nothing may load from the network
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => { if (!r.url().startsWith('data:')) errs.push('net ' + r.url().slice(0, 80)); });
    await p.goto(file); await p.waitForTimeout(1500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
    await p.waitForTimeout(1500);
    const info = await p.evaluate(() => ({ broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.src.slice(0, 40)).length,
      imgs: document.images.length, font: document.fonts.check('900 40px Archivo') && document.fonts.check('500 16px Oswald') }));
    console.log(w, JSON.stringify(info), errs.length ? errs : 'no errors');
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
    await p.screenshot({ path: `../../_shots/solo-${w}.png`, fullPage: true });
  }
  await b.close();
})();
