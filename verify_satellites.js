import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto('http://localhost:8000');
  await page.waitForTimeout(2000);

  // Check the global toggle to turn on all layers
  await page.check('#global-toggle');
  await page.waitForTimeout(2000);

  await page.screenshot({ path: '/home/jules/verification/satellites_active.png' });
  console.log('Screenshot captured to /home/jules/verification/satellites_active.png');

  await browser.close();
})();
