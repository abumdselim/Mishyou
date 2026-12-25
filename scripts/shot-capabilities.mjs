/** shot-capabilities.mjs — v2.7 capabilities redesign QA:
 * index + all three pages, desktop and mobile, plus full-page captures
 * of the new "What I offer" services section. */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const OUT = '/tmp/shots-caps';
const ROUTES = [
  '/capabilities',
  '/capabilities/design-development',
  '/capabilities/automation-ai',
  '/capabilities/consultancy',
];
const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900 },
  { name: '375', width: 375, height: 700 },
];

const browser = await chromium.launch();
for (const v of VIEWPORTS) {
  for (const r of ROUTES) {
    const page = await browser.newPage({ viewport: { width: v.width, height: v.height } });
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);
    const slug = r.replace(/\/capabilities\/?/, '') || 'index';
    await page.screenshot({ path: `${OUT}/${v.name}-${slug}-top.png` });
    if (v.name === '1440') {
      // full page for the services section layout
      await page.screenshot({ path: `${OUT}/${v.name}-${slug}-full.png`, fullPage: true });
    }
    console.log(`${v.name} ${slug} errors=${errors.length}`);
    await page.close();
  }
}
await browser.close();
console.log('done');
