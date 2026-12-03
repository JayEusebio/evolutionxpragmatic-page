const { chromium } = require('playwright-core'); const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await (await b.newContext({ viewport: { width: 390, height: 900 }, isMobile: true, hasTouch: true })).newPage();
  await p.goto('file:///' + 'C:/Users/ruchi_54me8uw/Documents/Maya Deposit Design Test/index.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelector('.tc').scrollIntoView());
  await p.waitForTimeout(1500);
  await p.screenshot({ path: '../../_shots/v2/maya-closed.png' });
  await p.click('.tc__btn'); await p.waitForTimeout(1500);
  await p.evaluate(() => document.querySelector('.tc').scrollIntoView());
  await p.waitForTimeout(800);
  await p.screenshot({ path: '../../_shots/v2/maya-open.png' });
  await b.close();
})();
