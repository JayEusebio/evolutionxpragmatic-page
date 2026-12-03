// Load a 747 page and save every JSON response that looks like a casino game list.
const { chromium } = require('playwright-core');
const fs = require('fs');
(async () => {
  const url = process.argv[2];
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 } })).newPage();
  const hits = [];
  page.on('response', async res => {
    const u = res.url();
    if (!/game|casino/i.test(u)) return;
    const ct = res.headers()['content-type'] || '';
    if (!ct.includes('json')) return;
    try { const body = await res.text(); if (body.length > 200) hits.push({ u, len: body.length, body }); } catch (e) {}
  });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(14000);
  for (let y = 0; y < 6000; y += 700) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(300); }
  await page.waitForTimeout(3000);
  fs.writeFileSync('../../_ref/api-hits.json', JSON.stringify(hits));
  console.log(page.url());
  hits.forEach(h => console.log(h.len, h.u.slice(0, 200)));
  await browser.close();
})();
