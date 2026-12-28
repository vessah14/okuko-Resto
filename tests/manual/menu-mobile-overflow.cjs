const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://localhost:3000/menu', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const m = await page.evaluate(() => {
    const h = document.documentElement;
    return {overflow: Math.max(0, h.scrollWidth - h.clientWidth), clientW:h.clientWidth, scrollW:h.scrollWidth};
  });
  console.log(JSON.stringify(m));
  await browser.close();
})().catch(e=>{ console.error(e.message); process.exit(1);});
