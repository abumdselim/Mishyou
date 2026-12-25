/** shot-v24.mjs — visual verification of the 8 owner fixes. */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 375, height: 700 } });
const page = await ctx.newPage();
await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));

await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2600);
await page.screenshot({ path: '/tmp/shots/f1-hero-mobile.png' });

const hasMarquee = await page.evaluate(() => !!document.querySelector('.marquee'));
const hasResearch = await page.evaluate(() => !!document.querySelector('#research'));
console.log('marquee removed:', !hasMarquee, '| research hidden:', !hasResearch);

await page.evaluate(() => document.querySelector('#works').scrollIntoView());
await page.waitForTimeout(1300);
await page.screenshot({ path: '/tmp/shots/f2-projects.png' });

await page.evaluate(() => document.querySelector('#footer').scrollIntoView());
await page.waitForTimeout(1300);
await page.screenshot({ path: '/tmp/shots/f3-footer-mobile.png' });

// pill label on inner page
await page.goto(BASE + '/capabilities/legal-tech', { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.6));
await page.waitForTimeout(1400);
const label = await page.evaluate(() =>
  document.querySelector('.pill-flip__face')?.textContent,
);
console.log('inner pill label:', label);
await page.screenshot({ path: '/tmp/shots/f4-pill-inner.png' });

await browser.close();

// desktop footer circle
const b2 = await chromium.launch();
const c2 = await b2.newContext({ viewport: { width: 1440, height: 900 } });
const p2 = await c2.newPage();
await p2.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
await p2.goto(BASE + '/', { waitUntil: 'networkidle' });
await p2.waitForTimeout(2200);
await p2.evaluate(() => document.querySelector('#footer').scrollIntoView({ block: 'center' }));
await p2.waitForTimeout(1200);
await p2.screenshot({ path: '/tmp/shots/f5-footer-desktop.png' });
// capability page numbers gone
await p2.goto(BASE + '/capabilities/legal-tech', { waitUntil: 'networkidle' });
await p2.waitForTimeout(1800);
const idxText = await p2.evaluate(() => document.body.innerText.match(/\b0\d\b/g)?.join(',') || 'none');
console.log('capability page 0N numbers:', idxText);
await b2.close();
console.log('done');
