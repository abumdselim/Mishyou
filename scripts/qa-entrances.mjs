/**
 * qa-entrances.mjs — verifies (1) the Menu pill gate on home (never on the
 * hero, floats in past it, hides again on scroll-up) + 35% gate on other
 * pages, and (2) the page-enter choreography on EVERY route:
 * cold load → preloader curtain lifts + content settles;
 * in-app nav → is-transitioning cover, curtain word set, reveal, URL change.
 * Exits non-zero if any check fails or console errors appear.
 */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const ROUTES = [
  '/',
  '/work',
  '/work/intactic',
  '/work/ongko',
  '/work/ainangon',
  '/about',
  '/contact',
  '/capabilities',
  '/capabilities/ui-ux-prototypes',
  '/capabilities/full-stack-builds',
  '/capabilities/websites-web-apps',
  '/capabilities/product-planning',
  '/capabilities/consultancy',
  '/capabilities/ai-systems',
  '/capabilities/legal-tech',
  '/capabilities/e-commerce',
  '/capabilities/offline-first-pwa',
  '/capabilities/saas-products',
  '/writing',
  '/writing/ongko-offline-first',
  '/writing/legal-tech-deserves-care',
  '/writing/intactic-origin',
];

const fails = [];
const ok = (name, cond) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}`);
  if (!cond) fails.push(name);
};

const browser = await chromium.launch();

// ---------- 1. Menu pill gate ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const pillVisible = () =>
    page.evaluate(() => {
      const t = getComputedStyle(document.querySelector('.site-header')).transform;
      const m = t.match(/matrix\(([^)]+)\)/);
      if (!m) return false; // 'none' = untransformed = visible
      const ty = parseFloat(m[1].split(',')[5]);
      return Math.abs(ty) < 2; // settled at translateY(0)
    });

  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.3));
  await page.waitForTimeout(1300);
  ok('home: pill hidden at 30% scroll', !(await pillVisible()));
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.85));
  await page.waitForTimeout(1300);
  ok('home: pill still hidden at 85% (on hero)', !(await pillVisible()));
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.1));
  await page.waitForTimeout(1400);
  ok('home: pill visible past hero', await pillVisible());
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.4));
  await page.waitForTimeout(1400);
  ok('home: pill hides again scrolling back onto hero', !(await pillVisible()));

  await page.goto(BASE + '/work', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5));
  await page.waitForTimeout(1400);
  ok('/work: pill visible past 35% (short gate on inner pages)', await pillVisible());
  await ctx.close();
}

// ---------- 2. Cold-load entrance (fresh session each — representative
// routes; every route is additionally covered by the in-app nav loop) ------
{
  const coldRoutes = ['/', '/work', '/capabilities/legal-tech', '/writing', '/contact'];
  for (const route of coldRoutes) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
    // wait for the preloader to finish (is-loading cleared)
    let cleared = false;
    try {
      await page.waitForFunction(
        () => !document.documentElement.classList.contains('is-loading'),
        null,
        { timeout: 12000 },
      );
      cleared = true;
    } catch {}
    await page.waitForTimeout(1200);
    const contentVisible = await page.evaluate(() => {
      const main = document.querySelector('#main');
      return !!main && main.getBoundingClientRect().height > 100;
    });
    ok(`cold ${route}: preloader curtain lifted → content rendered`, cleared && contentVisible);
    ok(`cold ${route}: zero console errors (${errors.length})`, errors.length === 0);
    if (errors.length) console.log(errors.slice(0, 5));
    await ctx.close();
  }
}

// ---------- 3. In-app curtain navigation to every route ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  for (const route of ROUTES) {
    if (route === '/') continue; // same-route click = full reload by design
    const result = await page.evaluate(async (r) => {
      const a = document.createElement('a');
      a.href = r;
      a.dataset.transitionLabel = 'QA';
      a.style.position = 'fixed';
      a.style.opacity = '0';
      document.body.appendChild(a);
      a.click();
      const wordEl = document.querySelector('.curtain__word');
      const t0 = performance.now();
      const transitioningSeen = await new Promise((res) => {
        const iv = setInterval(() => {
          if (document.documentElement.classList.contains('is-transitioning')) {
            clearInterval(iv);
            res(true);
          } else if (performance.now() - t0 > 4000) {
            clearInterval(iv);
            res(false);
          }
        }, 30);
      });
      const word = wordEl ? wordEl.textContent : '';
      const done = await new Promise((res) => {
        const iv = setInterval(() => {
          if (!document.documentElement.classList.contains('is-transitioning')) {
            clearInterval(iv);
            res(true);
          } else if (performance.now() - t0 > 9000) {
            clearInterval(iv);
            res(false);
          }
        }, 30);
      });
      return { transitioningSeen, word, done, url: location.pathname, stuck: !done };
    }, route);

    const pass =
      result.transitioningSeen &&
      result.word === 'QA' &&
      result.done &&
      result.url === route;
    ok(
      `nav ${route}: curtain cover → word "${result.word}" → reveal → ${result.url}`,
      pass,
    );
    await page.waitForTimeout(700); // let once-in settle before next leg
  }
  ok(`in-app nav: zero console errors (${errors.length})`, errors.length === 0);
  if (errors.length) console.log(errors.slice(0, 5));
  await ctx.close();
}

await browser.close();
if (fails.length) {
  console.log(`\n${fails.length} FAILURES`);
  process.exit(1);
}
console.log('\nALL PASS');
