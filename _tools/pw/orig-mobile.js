// Render the original promo page as a phone and capture its navigation (top + bottom bars, menu).
const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  });
  const page = await ctx.newPage();
  await page.goto('https://ph.747.live/promos/live-casino-rebate', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(12000);
  // dismiss the age modal if present
  await page.evaluate(() => {
    document.querySelectorAll('#customModalOverlay input[type=checkbox]').forEach(c => { c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); });
    const b = document.getElementById('agreeBtn'); if (b) { b.disabled = false; b.click(); }
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '../../_ref/orig-m-fold.png' });
  const nav = await page.evaluate(() => {
    const vh = innerHeight;
    const fixedBottom = [...document.querySelectorAll('body *')].filter(el => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      return (cs.position === 'fixed' || cs.position === 'sticky') && r.bottom >= vh - 2 && r.height < 160 && r.width > 300;
    }).map(el => ({ cls: el.className && el.className.baseVal === undefined ? el.className : '', html: el.innerText.trim().replace(/\s+/g, ' | ').slice(0, 300),
      links: [...el.querySelectorAll('a')].map(a => [a.innerText.trim(), a.href]) }));
    const top = [...document.querySelectorAll('header a, header button, [class*="header"] a')].slice(0, 60).map(a => [a.innerText.trim().replace(/\s+/g, ' '), a.href || '', a.getAttribute('title') || a.getAttribute('aria-label') || '']);
    return { url: location.href, fixedBottom, top };
  });
  console.log(JSON.stringify(nav, null, 1));
  await browser.close();
})();
