// usage: node shot.js <width> <height> <outPrefix> [mobile]
const { chromium } = require('playwright-core');
const path = require('path');

(async () => {
  const [w, h, out, mobile] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const ctx = await browser.newContext({
    viewport: { width: +w, height: +h }, deviceScaleFactor: 1,
    isMobile: !!mobile, hasTouch: !!mobile,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const file = 'file:///' + path.resolve(__dirname, '../../site/index.html').replace(/\\/g, '/');
  await page.goto(file, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  // scroll through so reveal/IO animations fire
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 400) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(2500);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return [...document.querySelectorAll('body *')].filter(el => {
      const r = el.getBoundingClientRect();
      return r.right > vw + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('.marquee, .sheet, .bands, .bigword');
    }).slice(0, 8).map(el => el.className + ' ' + Math.round(el.getBoundingClientRect().right));
  });
  await page.screenshot({ path: out + '-fold.png' });
  await page.screenshot({ path: out + '-full.png', fullPage: true });
  console.log(JSON.stringify({ errors, overflow, total }));
  if (process.argv[6] === 'sheet') {
    await page.click('.topbar [data-open-sheet]');
    await page.waitForTimeout(700);
    await page.screenshot({ path: out + '-sheet.png' });
  }
  await browser.close();
})();
