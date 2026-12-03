// Group casino game icons on the 747 home page by their section, keeping link + title.
const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 } })).newPage();
  await page.goto(process.argv[2] || 'https://ph.747.live/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(10000);
  for (let y = 0; y < 12000; y += 600) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(250); }
  await page.waitForTimeout(3000);
  const data = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('img[src*="casinoGameIcon"]').forEach(img => {
      let sec = img.closest('section, [class*="module"], [class*="Module"]');
      let heading = '';
      for (let el = img; el && !heading; el = el.parentElement) {
        const h = el.querySelector && el.querySelector('h1,h2,h3,h4,[class*="title"],[class*="Title"]');
        if (h && h.innerText.trim() && !h.contains(img)) heading = h.innerText.trim().split('\n')[0];
      }
      const card = img.closest('a, [class*="game"], [class*="Game"]') || img.parentElement;
      out.push({ heading, src: img.src, title: img.alt || card.getAttribute('title') || '', href: (img.closest('a') || {}).href || '', text: card.innerText.trim().replace(/\s+/g, ' ').slice(0, 40) });
    });
    return { url: location.href, out };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
