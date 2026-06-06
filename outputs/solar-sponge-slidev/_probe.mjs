import { chromium } from 'playwright-chromium';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto('http://localhost:3030/3', { waitUntil: 'networkidle' });
await p.waitForTimeout(600);
const r = await p.evaluate(() => {
  const lay = document.querySelector('.compare-grid').parentElement;
  const cs = getComputedStyle(lay);
  return { display: cs.display, flexDirection: cs.flexDirection, justifyContent: cs.justifyContent, height: cs.height, supportsHas: CSS.supports('selector(:has(*))') };
});
console.log(JSON.stringify(r));
await b.close();
