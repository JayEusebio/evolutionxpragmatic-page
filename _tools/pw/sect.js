// usage: node sect.js <w> <h> <selector> <out> <scrollFraction 0..1 within the section> [mobile]
const { chromium } = require('playwright-core'); const path = require('path');
(async () => {
  const [w, h, sel, out, frac, mobile] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: !!mobile, hasTouch: !!mobile })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///' + path.resolve(__dirname, '../../site/index.html').split(path.sep).join('/'), { waitUntil: 'networkidle' });
  const y = await p.evaluate(([sel, frac]) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect(); return r.top + scrollY + (r.height - innerHeight) * +frac; }, [sel, frac]);
  for (let s = 0; s <= y; s += 300) { await p.evaluate(s => scrollTo(0, s), s); await p.waitForTimeout(60); }
  await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(1800);
  await p.screenshot({ path: out });
  console.log(JSON.stringify(errs));
  await b.close();
})();
