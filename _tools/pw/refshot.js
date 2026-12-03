const { chromium } = require('playwright-core');
(async () => {
  const [url, w, h, out] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage();
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  await p.screenshot({ path: out + '-fold.png' });
  await p.screenshot({ path: out + '-full.png', fullPage: true });
  const fonts = await p.evaluate(() => [...new Set([...document.querySelectorAll('h1,h2,h3,p,a,body')].map(e => getComputedStyle(e).fontFamily))]);
  console.log(total, JSON.stringify(fonts));
  await b.close();
})();
