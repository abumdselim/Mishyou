/** measure-hero.mjs — real boxes of name rows vs photo face zone per viewport */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const VIEWPORTS = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1280x720', width: 1280, height: 720 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '768x900', width: 768, height: 900 },
  { name: '430x932', width: 430, height: 932 },
  { name: '375x700', width: 375, height: 700 },
  { name: '320x700', width: 320, height: 700 },
];

const browser = await chromium.launch();
for (const v of VIEWPORTS) {
  const page = await browser.newPage({ viewport: { width: v.width, height: v.height } });
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600);
  const m = await page.evaluate(() => {
    const r = (el) => {
      const b = el.getBoundingClientRect();
      return { top: +b.top.toFixed(0), bottom: +b.bottom.toFixed(0), left: +b.left.toFixed(0), right: +b.right.toFixed(0), h: +b.height.toFixed(0) };
    };
    const img = document.querySelector('.hero__portrait-inner img');
    const rows = [...document.querySelectorAll('.big-name .row')];
    const role = document.querySelector('.hero__role');
    const imgB = r(img);
    return {
      img: imgB,
      row1: r(rows[0]),
      row2: r(rows[1]),
      roleTop: r(role).top,
      // face landmarks as fractions of the 640px square: hair top ~4%, eyes ~30.5%, chin ~47%
      eyesY: +(imgB.top + 0.305 * imgB.height).toFixed(0),
      chinY: +(imgB.top + 0.47 * imgB.height).toFixed(0),
      row1GapEyes: +(r(rows[0]).top - (imgB.top + 0.305 * imgB.height)).toFixed(0),
    };
  });
  console.log(v.name, JSON.stringify(m));
  await page.close();
}
await browser.close();
