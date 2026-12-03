// Render the live promo page and list the game tiles in the Live Casino slider (#r3348).
const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 } })).newPage();
  await page.goto('https://ph.747.live/promos/live-casino-rebate', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(12000);
  const data = await page.evaluate(() => {
    const root = document.getElementById('r3348') || document.body;
    const tiles = [...root.querySelectorAll('img')].map(img => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      title: (img.closest('[title]') || {}).title || '',
      text: (img.closest('[class*="slide"], [class*="game"], a') || img.parentElement).innerText.trim().slice(0, 60),
    }));
    return { found: !!document.getElementById('r3348'), tiles };
  });
  console.log(JSON.stringify(data, null, 1));
  await page.screenshot({ path: '../../_ref/live-desktop.png', fullPage: true });
  await browser.close();
})();
