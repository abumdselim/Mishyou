/**
 * shot-hero.mjs — baseline hero screenshots at 3 viewports.
 * Skips the preloader via sessionStorage (same flag the site uses),
 * waits for the settle animation, captures viewport + scrolled states.
 */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const OUT = '/tmp/shots';
const VIEWPORTS = [
  { name: '1920', width: 1920, height: 1080 },
  { name: '1280-laptop', width: 1280, height: 720 },
  { name: '1440', width: 1440, height: 900 },
  { name: '768', width: 768, height: 900 },
  { name: '375', width: 375, height: 700 },
];

const browser = await chromium.launch();
for (const v of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: v.width, height: v.height },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600); // enter settle
  await page.screenshot({ path: `${OUT}/hero-${v.name}-top.png` });
  // scrolled: hero half gone
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/hero-${v.name}-half.png` });
  // scrolled: past hero (pill should be visible per current 30% rule)
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.15));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/hero-${v.name}-past.png` });
  await ctx.close();
}
await browser.close();
console.log('done');
