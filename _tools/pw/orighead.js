const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [w, h, m] of [[390, 844, true], [1440, 900, false]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto(require('url').pathToFileURL(path.resolve('../../_ref/page-desktop.html')).href, { waitUntil: 'load', timeout: 60000 }).catch(e => console.log('nav', e.message));
    await p.waitForTimeout(3000);
    await p.screenshot({ path: `../../_shots/origheadD-${w}.png` });
    console.log(w, await p.evaluate(() => { const h = document.querySelector('.header-rows'); return h ? h.innerText.replace(/\s+/g, ' | ').slice(0, 400) : 'none'; }));
  }
  await b.close();
})();
