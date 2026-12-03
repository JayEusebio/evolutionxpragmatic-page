// usage: node tc.js <w> <h> <outPrefix> [mobile] : terms card closed, then opened
const { chromium } = require('playwright-core'); const path = require('path');
(async () => {
  const [w, h, out, mobile] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: !!mobile, hasTouch: !!mobile })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///' + path.resolve(__dirname, '../../site/index.html').split(path.sep).join('/'), { waitUntil: 'networkidle' });
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(50); }
  const go = () => p.evaluate(() => { const r = document.querySelector('.tc').getBoundingClientRect(); scrollTo(0, r.top + scrollY - 90); });
  await go(); await p.waitForTimeout(1200);
  await p.screenshot({ path: out + '-closed.png' });
  const tabbable = await p.evaluate(() => [...document.querySelectorAll('.tc__body a')].map(a => a.closest('[inert]') ? 'inert' : 'live'));
  await p.click('.tc__btn'); await p.waitForTimeout(1300); await go(); await p.waitForTimeout(300);
  await p.screenshot({ path: out + '-open.png' });
  const vw = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(JSON.stringify({ errs, closedLinks: tabbable, hOverflow: vw }));
  await b.close();
})();
