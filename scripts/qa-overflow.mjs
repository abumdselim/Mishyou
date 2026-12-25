/**
 * qa-overflow.mjs — zero-horizontal-overflow sweep on key routes at
 * 8 widths + reduced-motion static render sanity.
 */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const ROUTES = ['/', '/work', '/capabilities', '/capabilities/legal-tech', '/writing', '/contact'];
const WIDTHS = [320, 360, 375, 430, 768, 1024, 1440, 1920];

const browser = await chromium.launch();
const fails = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

for (const w of WIDTHS) {
  const page = await ctx.newPage();
  await page.setViewportSize({ width: w, height: w < 600 ? 700 : 900 });
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  for (const r of ROUTES) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (over > 0) {
      console.log(`FAIL ${w}px ${r}: +${over}px horizontal overflow`);
      fails.push(`${w}${r}`);
    }
  }
  await page.close();
}

// reduced-motion: hero fully visible statically (photo + both name lines + role)
{
  const page = await ctx.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const vis = await page.evaluate(() => {
    const img = document.querySelector('.hero__portrait-inner img');
    const rows = [...document.querySelectorAll('.big-name .row')];
    const role = document.querySelector('.hero__role .h4');
    const iR = img?.getBoundingClientRect();
    const rowOk = rows.every((r) => {
      const b = r.getBoundingClientRect();
      return b.height > 20 && b.top >= 0;
    });
    return !!iR && iR.height > 300 && rowOk && !!role && role.getBoundingClientRect().height > 10;
  });
  console.log(`${vis ? 'PASS' : 'FAIL'} reduced-motion static hero (photo+names+role visible)`);
  if (!vis) fails.push('reduced-motion');
  await page.close();
}

await ctx.close();
await browser.close();
if (fails.length) {
  console.log(`${fails.length} FAILURES`);
  process.exit(1);
}
console.log('ALL PASS');
