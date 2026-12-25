import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.addInitScript(() => sessionStorage.setItem('mishu-preloaded', '1'));
await p.goto('http://localhost:3000/capabilities/legal-tech', { waitUntil: 'networkidle' });
await p.waitForTimeout(2000);
const hits = await p.evaluate(() => {
  const out = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (el.children.length === 0 && /\b0\d\b/.test(el.textContent || '')) {
      out.push(el.tagName + '.' + el.className + ' → ' + el.textContent.trim().slice(0, 60));
    }
  });
  return out;
});
console.log(hits.join('\n') || 'none');
await b.close();
