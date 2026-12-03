// usage: node probe.js <w> <h> <out> : slider at max, screenshot chart + overflow report
const { chromium } = require('playwright-core'); const path = require('path');
(async () => {
  const [w, h, out] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: true, hasTouch: true })).newPage();
  await p.goto('file:///' + path.resolve(__dirname, '../../site/index.html').split(path.sep).join('/'), { waitUntil: 'networkidle' });
  await p.evaluate(() => { const r = document.querySelector('[data-turnover]'); r.value = 1000; r.dispatchEvent(new Event('input')); document.querySelector('#chart').scrollIntoView(); });
  await p.waitForTimeout(1500);
  const bad = await p.evaluate(() => [...document.querySelectorAll('#chart *, .topbar *')].filter(e => { const r = e.getBoundingClientRect(), pr = e.parentElement.getBoundingClientRect(); return r.right > document.documentElement.clientWidth + 1 || (e.matches('.calc__val') && e.scrollWidth > e.clientWidth); }).map(e => e.className));
  console.log(JSON.stringify(bad));
  await p.screenshot({ path: out, fullPage: false });
  await b.close();
})();
