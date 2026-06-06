import { chromium } from 'playwright-chromium';

const n = Number(process.argv[2] || 9);
const outDir = process.argv[3] || '/tmp/slidev-shots';
import { mkdirSync } from 'fs';
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });

for (let i = 1; i <= n; i++) {
  await page.goto(`http://localhost:3030/${i}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${outDir}/slide-${String(i).padStart(2, '0')}.png` });
  console.log('shot', i);
}
await browser.close();
