/** qa-live-v25.mjs — production smoke for the 8-point pass. */
import { chromium } from 'playwright';
const BASE = 'https://mishu.dev';
const fails = [];
const ok = (n, c) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${n}`); if (!c) fails.push(n); };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 375, height: 700 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.waitForTimeout(3200);
const home = await page.evaluate(() => ({
  marquee: !!document.querySelector('.marquee'),
  research: !!document.querySelector('#research'),
  read: document.body.innerText.includes('Read more'),
  projectsHead: !!document.querySelector('.section-header__sub-bold'),
}));
ok('live: marquee removed', !home.marquee);
ok('live: research hidden', !home.research);
ok('live: no "Read more"', !home.read);
ok('live: bold projects subtitle present', home.projectsHead);

const gap = await page.evaluate(() => {
  const m = document.querySelector('.big-name .row-mask--2')?.getBoundingClientRect();
  const r = document.querySelector('.hero__role')?.getBoundingClientRect();
  if (!m || !r) return -1;
  return Math.round(r.top - m.bottom);
});
ok(`live: mobile name→role gap closed (${gap}px)`, gap >= -20 && gap < 40);

await page.goto(BASE + '/capabilities/legal-tech', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const cap = await page.evaluate(() => ({
  nums: [...document.querySelectorAll('.cap-includes li span')].map((s) => s.textContent).join('|'),
  label: document.querySelector('.page-header .h5-label')?.textContent,
}));
ok('live: includes have no numbers', !/\d/.test(cap.nums));
ok(`live: page label "${cap.label}"`, cap.label === 'Capabilities');

await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.6));
await page.waitForTimeout(1400);
const pill = await page.evaluate(() => document.querySelector('.pill-flip__face')?.textContent);
ok(`live: inner pill reads "${pill}"`, pill === 'Home');
await page.click('.site-header__menu');
const t0 = Date.now();
let landed = '';
while (Date.now() - t0 < 9000) {
  await page.waitForTimeout(300);
  landed = await page.evaluate(() => location.pathname);
  const busy = await page.evaluate(() => document.documentElement.classList.contains('is-transitioning'));
  if (landed === '/' && !busy) break;
}
ok(`live: pill click → home (${landed})`, landed === '/');

const footer = await page.evaluate(() => {
  window.scrollTo(0, document.body.scrollHeight);
  return new Promise((res) => setTimeout(() => {
    const l = document.querySelector('.btn-circle__label');
    res(l ? getComputedStyle(l).display : 'missing');
  }, 900));
});
ok(`live: circle label inline-flex (${footer})`, footer === 'inline-flex');
ok(`live: zero console errors (${errors.length})`, errors.length === 0);
if (errors.length) console.log(errors.slice(0, 3));
await ctx.close();
await browser.close();
if (fails.length) process.exit(1);
console.log('LIVE ALL PASS');
