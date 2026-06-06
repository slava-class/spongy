import { chromium } from 'playwright-chromium';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });

async function measure(slide, selectors) {
  await page.goto(`http://localhost:3030/${slide}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const r = await page.evaluate((sels) => {
    const vh = window.innerHeight;
    const out = { _vh: vh };
    for (const s of sels) {
      const el = document.querySelector(s);
      if (!el) { out[s] = 'missing'; continue; }
      const b = el.getBoundingClientRect();
      out[s] = { top: Math.round(b.top), bottom: Math.round(b.bottom), clipped: b.bottom > vh + 1 || b.top < -1 };
    }
    return out;
  }, selectors);
  console.log(`slide ${slide}:`, JSON.stringify(r));
}

await measure(1, ['.opening-catch', '.suburb-card']);
await measure(6, ['.bottom-line', '.verify', '.balance', '.surplus']);
await measure(9, ['.ask-grid', '.close-slide h2']);
await browser.close();
