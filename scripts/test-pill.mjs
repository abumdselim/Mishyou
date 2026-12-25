import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
await p.goto('http://localhost:3000/work/ongko', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.evaluate(() => window.scrollTo(0, window.innerHeight * 0.6));
await p.waitForTimeout(1400);
// hover flip
const flip = await p.evaluate(() => {
  const alt = document.querySelector('.pill-flip__face--alt');
  return alt ? getComputedStyle(alt).transform : 'missing';
});
console.log('alt face pre-hover transform:', flip);
await p.hover('.site-header__menu');
await p.waitForTimeout(700);
const flip2 = await p.evaluate(() => getComputedStyle(document.querySelector('.pill-flip__face--alt')).transform);
console.log('alt face hovered transform (≈none/matrix identity expected):', flip2);
// click → home
await p.click('.site-header__menu');
const t0 = Date.now();
let landed = '';
while (Date.now() - t0 < 9000) {
  await p.waitForTimeout(300);
  landed = await p.evaluate(() => location.pathname);
  const busy = await p.evaluate(() => document.documentElement.classList.contains('is-transitioning'));
  if (landed === '/' && !busy) break;
}
console.log('click → landed on:', landed);
await b.close();
