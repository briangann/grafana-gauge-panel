// Captures the threshold-band showcase dashboard panels as 432x448 PNGs for catalog-docs/img.
// Prereqs: `pnpm server` running (provisioning loads D3Gauge-ThresholdBands.json and the
// testdata datasource), plugin built so dist/ is mounted, and pngquant available for
// the quantize step documented in scripts/README.md.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = process.env.GRAFANA_URL || 'http://localhost:3000';
const OUT = process.env.OUT_DIR || fileURLToPath(new URL('../scratch/bands', import.meta.url));
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
await page.goto(BASE + '/login');
const login = await ctx.request.post(BASE + '/login', { data: { user: 'admin', password: 'admin' } });
if (login.status() !== 200) {
  throw new Error('login failed: ' + login.status());
}
await ctx.request.put(BASE + '/api/user/preferences', { data: { theme: 'dark' } });
await page.goto(BASE + '/d/d3gauge-threshold-bands/d3-gauge-threshold-bands');
await page.waitForLoadState('networkidle');
await page.waitForSelector('text=A-series', { timeout: 20000 });
await page.waitForTimeout(3000); // let needle animation settle

// Panel titles are the capture selectors; keep in sync with the dashboard JSON.
const targets = [
  ['Bands on the dial', 'band-dial.png'],
  ['Upper ranges only', 'band-upper.png'],
  ['Value takes the threshold color', 'band-on-value.png'],
  ['Five-step fine bands', 'band-fine.png'],
  ['Bands on the VU dark face', 'band-vu-dark.png'],
];
for (const [title, file] of targets) {
  const sec = page
    .locator('section')
    .filter({ has: page.locator(`h2:text-is("${title}")`) })
    .last();
  const n = await page
    .locator('section')
    .filter({ has: page.locator(`h2:text-is("${title}")`) })
    .count();
  await sec.waitFor({ state: 'visible' });
  await sec.scrollIntoViewIfNeeded();
  await sec.getByText('A-series').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(800);
  const box = await sec.boundingBox();
  const text = await sec.textContent();
  const vm = text.match(/([\d.]+)%/);
  console.log(`${title}: matches=${n} box=${box ? `${box.width}x${box.height}` : 'none'} value=${vm ? vm[1] : '??'}`);
  await sec.screenshot({ path: `${OUT}/${file}` });
}
await browser.close();
console.log('done');
