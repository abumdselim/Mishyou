/**
 * qa-smooth-gate.mjs — verify the research tablet gate (smooth scroll OFF
 * at ≤1024px, binding rule from docs/research/design/responsive-behaviour.md).
 * Signal: Lenis toggles the `lenis lenis-smooth` classes on <html>.
 * Also tests the resize crossing both ways and that native scroll works
 * below the gate.
 */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 800 } });
await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));

const cls = () => page.evaluate(() => document.documentElement.classList.contains('lenis'));
const fails = [];

// 1. Desktop 1440 → lenis active
await page.goto(BASE + '/about', { waitUntil: 'networkidle' });
let c = await cls();
console.log('1440 initial      : lenis =', c);
if (!c) fails.push('1440: lenis missing');

// 2. Resize down to 900 → native (class gone)
await page.setViewportSize({ width: 900, height: 800 });
await page.waitForTimeout(300);
c = await cls();
console.log('900 after resize  : lenis =', c);
if (c) fails.push('900: lenis still active below gate');

// 3. Native scroll still works at 900
await page.evaluate(() => window.scrollTo(0, 600));
await page.waitForTimeout(120);
const y900 = await page.evaluate(() => window.scrollY);
console.log('900 scrollY       :', y900);
if (y900 < 500) fails.push('900: native scroll broken');

// 4. Resize back up to 1100 → smooth re-enabled
await page.setViewportSize({ width: 1100, height: 800 });
await page.waitForTimeout(300);
c = await cls();
console.log('1100 after resize : lenis =', c);
if (!c) fails.push('1100: smooth not re-enabled above gate');

// 5. Exactly 1024 → native (gate is ≤1024)
await page.setViewportSize({ width: 1024, height: 800 });
await page.waitForTimeout(300);
c = await cls();
console.log('1024 after resize : lenis =', c);
if (c) fails.push('1024: lenis active at the gate');

// 6. Fresh load at 1024 → native from the start
await page.reload({ waitUntil: 'networkidle' });
c = await cls();
console.log('1024 fresh load   : lenis =', c);
if (c) fails.push('1024 fresh: lenis initialised below gate');

// 7. Fresh load at 900, scroll + reveals still work (ScrollTrigger on native)
await page.setViewportSize({ width: 900, height: 800 });
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(700);
const reveals = await page.evaluate(() => {
  const els = document.querySelectorAll('[data-reveal], .fade-in, section');
  let moved = 0;
  els.forEach((el) => {
    const t = getComputedStyle(el).transform;
    if (t && t !== 'none') moved++;
  });
  return { sections: els.length, moved };
});
console.log('900 home transforms:', JSON.stringify(reveals));

await browser.close();
if (fails.length) { console.log('FAIL:', fails); process.exit(1); }
console.log('SMOOTH-GATE QA: ALL PASS');
