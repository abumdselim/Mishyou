/** shot-all.mjs — v2.8 iconography QA: capture every route at 1440 + 375
 * (top viewport), plus scrolled captures of the icon sections (capability
 * services, about services, contact details, includes list, 404) and one
 * hover state on a service row. Output: /tmp/shots-v28/ (files only —
 * reviewed via PIL contact sheets, not per-file Reads). */
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = 'http://localhost:3000';
const OUT = '/tmp/shots-v28';
mkdirSync(OUT, { recursive: true });

const ROUTES = [
  '/',
  '/about',
  '/capabilities',
  '/capabilities/design-development',
  '/capabilities/automation-ai',
  '/capabilities/consultancy',
  '/work',
  '/work/intactic',
  '/work/ongko',
  '/work/ainangon',
  '/writing',
  '/writing/ongko-offline-first',
  '/writing/legal-tech-deserves-care',
  '/writing/intactic-origin',
  '/contact',
  '/no-such-page',
];

const SCROLL_TARGETS = {
  '/capabilities/design-development': '.cap-services',
  '/capabilities/automation-ai': '.cap-services',
  '/capabilities/consultancy': '.cap-services',
  '/about': '.services-list',
  '/contact': '.contact-details',
};

const browser = await chromium.launch();
let totalErrors = 0;

for (const r of ROUTES) {
  const slug = (r === '/' ? 'home' : r.replace(/^\//, '').replaceAll('/', '-'));
  for (const [vp, w, h] of [['1440', 1440, 900], ['375', 375, 700]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `${OUT}/${vp}-${slug}.png` });
    if (vp === '375') {
      const doc = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      if (doc.overflow) console.log(`OVERFLOW ${r} @375`);
    }
    totalErrors += errors.length;
    if (errors.length) console.log(`ERRORS ${r} @${vp}:`, errors.slice(0, 2));
    await page.close();
  }
  if (SCROLL_TARGETS[r]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400);
    await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'center' }), SCROLL_TARGETS[r]);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/1440-${slug}-SECTION.png` });
    if (r === '/capabilities/design-development') {
      await page.hover('.cap-services li:nth-child(2)');
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/1440-services-HOVER.png` });
    }
    await page.close();
  }
}
await browser.close();
console.log(`done — total console errors: ${totalErrors}`);
