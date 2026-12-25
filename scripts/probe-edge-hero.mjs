/** probe-edge-hero.mjs — hero states the QA set never covered:
 *  short-landscape phones (≤820px height) and 200% browser zoom
 *  (charter §9). Checks: overflow, CTA + role inside the fold, name
 *  rows vs viewport, face clearance, console errors. */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const OUT = '/tmp/shots-edge';
const STATES = [
  { name: '844x390-landscape-phone', width: 844, height: 390 },
  { name: '740x360-landscape-small', width: 740, height: 360 },
  { name: '960x540-zoom200', width: 960, height: 540 },
  { name: '660x400-zoom200-of-1320', width: 660, height: 400 },
];

const browser = await chromium.launch();
for (const s of STATES) {
  const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600);
  const m = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth > doc.clientWidth;
    const q = (sel) => document.querySelector(sel);
    const vis = (sel) => {
      const el = q(sel);
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { top: +b.top.toFixed(0), bottom: +b.bottom.toFixed(0), inFold: b.bottom <= window.innerHeight && b.top >= 0 };
    };
    const img = q('.hero__portrait-inner img');
    const rows = [...document.querySelectorAll('.big-name .row')];
    const r1 = rows[0]?.getBoundingClientRect();
    const iB = img?.getBoundingClientRect();
    return {
      overflowX,
      scrollW: doc.scrollWidth,
      clientW: doc.clientWidth,
      role: vis('.hero__role'),
      cta: vis('.hero__cta'),
      row2Bottom: r1 ? +rows[1].getBoundingClientRect().bottom.toFixed(0) : null,
      vh: window.innerHeight,
      nameFits: r1 ? r1.left >= 0 && rows[1].getBoundingClientRect().right <= window.innerWidth : null,
      eyesClear: r1 && iB ? +(r1.top - (iB.top + 0.305 * iB.height)).toFixed(0) : null,
    };
  });
  await page.screenshot({ path: `${OUT}/${s.name}-top.png` });
  console.log(s.name, JSON.stringify({ ...m, errors: errors.slice(0, 3) }));
  await ctx.close();
}
await browser.close();
