// Screenshot the banner/ribbon join at a few scroll positions (the parallax only shows a seam mid-scroll).
const { chromium } = require('playwright-core'); const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [w, h, mob] of [[390, 844, 1], [1440, 900, 0]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: !!mob, hasTouch: !!mob })).newPage();
    await p.goto('file:///' + path.resolve(__dirname, '../../site/index.html').split(path.sep).join('/'), { waitUntil: 'networkidle' });
    await p.waitForTimeout(1400);
    for (const k of [0.3, 0.6]) {
      const y = await p.evaluate(k => { const r = document.querySelector('.topbanner').offsetHeight; scrollTo(0, r * k); return r; }, k);
      await p.waitForTimeout(500);
      await p.screenshot({ path: `../../_shots/v2/seam${w}-${k}.png` });
    }
  }
  await b.close();
})();
