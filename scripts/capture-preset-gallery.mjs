// Captures the preset gallery dashboard panels as 432x448 PNGs for catalog-docs/img.
// Prereqs: `pnpm server` running (provisioning loads D3Gauge-PresetGallery.json and the
// testdata datasource), plugin built so dist/ is mounted, and pngquant available for
// the quantize step documented in scripts/README.md.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = process.env.GRAFANA_URL || 'http://localhost:3000';
const OUT = process.env.OUT_DIR || fileURLToPath(new URL('../scratch/gallery', import.meta.url));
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
await page.goto(BASE + '/d/d3gauge-preset-gallery/d3-gauge-preset-gallery');
await page.waitForLoadState('networkidle');
await page.waitForSelector('text=A-series', { timeout: 20000 });
await page.waitForTimeout(3000); // let needle animation settle

// Panel titles are the capture selectors; keep in sync with the dashboard JSON.
const targets = [
  ['Flat classic', 'preset-flat.png'],
  ['Depth polished', 'preset-depth.png'],
  ['Chrome automotive', 'preset-chrome.png'],
  ['Vintage panel', 'preset-vintage.png'],
  ['Vintage smoked', 'preset-vintage-smoked.png'],
  ['VU backlit', 'preset-vu.png'],
  ['VU dark dial', 'preset-vu-dark.png'],
  ['VU dark + rim', 'preset-vu-dark-rim.png'],
  ['VU dark + smoked', 'preset-vu-dark-smoked.png'],
  ['Industrial', 'preset-industrial.png'],
  ['Compass', 'preset-compass.png'],
  ['VU dark + industrial', 'preset-vu-dark-industrial.png'],
  ['VU dark + compass', 'preset-vu-dark-compass.png'],
  ['VU compass', 'preset-vu-compass.png'],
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
