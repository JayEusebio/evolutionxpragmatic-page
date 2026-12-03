// usage: node hdr.js : header at phone (closed + drawer open) and desktop widths, plus cycling check
const { chromium } = require('playwright-core'); const path = require('path');
const url = 'file:///' + path.resolve(__dirname, '../../site/index.html').split(path.sep).join('/');
const O = '../../_shots/v2/';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const [w, h, mob, name] of [[390, 844, 1, 'h390'], [320, 640, 1, 'h320'], [1150, 800, 0, 'h1150'], [1440, 900, 0, 'h1440']]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: !!mob, hasTouch: !!mob })).newPage();
    p.on('pageerror', e => errs.push(name + ' ' + e));
    await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
    await p.screenshot({ path: O + name + '.png' });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (mob) { await p.click('.hdr__burger'); await p.waitForTimeout(400); await p.screenshot({ path: O + name + '-open.png' }); }
    if (name === 'h390') {
      await p.evaluate(() => document.querySelector('.climb').scrollIntoView({ block: 'center' }));
      const seq = [];
      for (let i = 0; i < 4; i++) { await p.waitForTimeout(1400); seq.push(await p.evaluate(() => [...document.querySelectorAll('.col')].findIndex(c => c.getAttribute('aria-checked') === 'true'))); }
      await p.screenshot({ path: O + 'cycle390.png' });
      await p.click('.col:nth-child(2)'); await p.waitForTimeout(3000);
      seq.push('after-tap:' + await p.evaluate(() => [...document.querySelectorAll('.col')].findIndex(c => c.getAttribute('aria-checked') === 'true')));
      console.log('cycle', JSON.stringify(seq));
    }
    console.log(name, 'hOverflow', ov);
  }
  console.log('errors', JSON.stringify(errs));
  await b.close();
})();
