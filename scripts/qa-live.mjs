/** qa-live.mjs — post-deploy smoke: pill gate + entrance on PRODUCTION. */
import { chromium } from 'playwright';

const BASE = 'https://mishu.dev';
const fails = [];
const ok = (n, c) => {
  console.log(`${c ? 'PASS' : 'FAIL'}  ${n}`);
  if (!c) fails.push(n);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(BASE + '/', { waitUntil: 'networkidle' });
let cleared = true;
try {
  await page.waitForFunction(
    () => !document.documentElement.classList.contains('is-loading'),
    null,
    { timeout: 12000 },
  );
} catch {
  cleared = false;
}
ok('live: preloader curtain lifts', cleared);
await page.waitForTimeout(2000);
await page.screenshot({ path: '/tmp/shots/live-hero.png' });

await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5));
await page.waitForTimeout(1300);
const hidden = await page.evaluate(() => {
  const t = getComputedStyle(document.querySelector('.site-header')).transform;
  const m = t.match(/matrix\(([^)]+)\)/);
  return !m || Math.abs(parseFloat(m[1].split(',')[5])) > 2;
});
ok('live: pill hidden mid-hero', hidden);

await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.15));
await page.waitForTimeout(1400);
const visible = await page.evaluate(() => {
  const t = getComputedStyle(document.querySelector('.site-header')).transform;
  const m = t.match(/matrix\(([^)]+)\)/);
  return m && Math.abs(parseFloat(m[1].split(',')[5])) < 2;
});
ok('live: pill visible past hero', visible);

const nav = await page.evaluate(async () => {
  const a = document.createElement('a');
  a.href = '/capabilities';
  a.dataset.transitionLabel = 'QA';
  document.body.appendChild(a);
  a.click();
  const t0 = performance.now();
  return new Promise((res) => {
    const iv = setInterval(() => {
      const busy = document.documentElement.classList.contains('is-transitioning');
      if (!busy && performance.now() - t0 > 500) {
        clearInterval(iv);
        res(location.pathname);
      } else if (performance.now() - t0 > 9000) {
        clearInterval(iv);
        res('TIMEOUT');
      }
    }, 30);
  });
});
ok(`live: curtain nav → /capabilities (${nav})`, nav === '/capabilities');
ok(`live: zero console errors (${errors.length})`, errors.length === 0);
if (errors.length) console.log(errors.slice(0, 3));

await ctx.close();
await browser.close();
if (fails.length) process.exit(1);
console.log('LIVE ALL PASS');
