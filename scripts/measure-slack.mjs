/** measure-slack.mjs — actual TEXT width of each name row vs container,
 * plus face-zone clearance, per viewport. Decides if the 320–430 slack
 * claim (docs: 21–27px) holds and whether the M can ever shave. */
import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const VIEWPORTS = [
  { name: '430x932', width: 430, height: 932 },
  { name: '390x844', width: 390, height: 844 },
  { name: '375x700', width: 375, height: 700 },
  { name: '360x740', width: 360, height: 740 },
  { name: '320x700', width: 320, height: 700 },
];

const browser = await chromium.launch();
for (const v of VIEWPORTS) {
  const page = await browser.newPage({ viewport: { width: v.width, height: v.height } });
  await page.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600);
  const m = await page.evaluate(() => {
    const textW = (row) => {
      const range = document.createRange();
      range.selectNodeContents(row);
      return +range.getBoundingClientRect().width.toFixed(1);
    };
    const rows = [...document.querySelectorAll('.big-name .row')];
    const container = document.querySelector('.big-name');
    const cs = getComputedStyle(container);
    const pad = parseFloat(cs.paddingLeft);
    const inner = container.getBoundingClientRect().width - pad * 2;
    const img = document.querySelector('.hero__portrait-inner img').getBoundingClientRect();
    const r1 = rows[0].getBoundingClientRect();
    return {
      inner: +inner.toFixed(1),
      row1Text: textW(rows[0]),
      row2Text: textW(rows[1]),
      slack1: +(inner - textW(rows[0])).toFixed(1),
      slack2: +(inner - textW(rows[1])).toFixed(1),
      // face landmarks: hair ~4%, eyes ~30.5% of the square (docs)
      eyesY: +(img.top + 0.305 * img.height).toFixed(0),
      row1Top: +r1.top.toFixed(0),
      eyesClear: +(r1.top - (img.top + 0.305 * img.height)).toFixed(0),
    };
  });
  console.log(v.name, JSON.stringify(m));
  await page.close();
}
await browser.close();
