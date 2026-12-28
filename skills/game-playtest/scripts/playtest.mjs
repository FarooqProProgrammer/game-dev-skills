#!/usr/bin/env node
// Usage: node playtest.mjs <url> [outDir]
// Set CHROME_PATH to use an existing Chromium.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [url, out = 'playtest-shots'] = process.argv.slice(2);
if (!url) {
  console.error('Usage: node playtest.mjs <url> [outDir]');
  process.exit(2);
}

// Resolve Playwright from the game's folder first, then from this script's.
let chromium;
for (const from of [join(process.cwd(), 'x.js'), import.meta.url]) {
  try {
    ({ chromium } = createRequire(from)('playwright'));
    break;
  } catch {}
}
if (!chromium) {
  console.error('Playwright not found. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const viewports = {
  desktop: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
};
mkdirSync(out, { recursive: true });
const problems = [];
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);

try {
  for (const [name, options] of Object.entries(viewports)) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    const report = (msg) => problems.push(`${name}: ${msg}`);
    page.on('pageerror', (e) => report(`page error: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && report(`console: ${m.text()}`));
    page.on('requestfailed', (r) => report(`request failed: ${r.url()}`));
    page.on('response', (r) => r.status() >= 400 && report(`HTTP ${r.status()}: ${r.url()}`));

    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(1000);
    const first = await page.screenshot({ path: join(out, `${name}-start.png`) });

    const { width, height } = options.viewport;
    if (options.hasTouch) await page.touchscreen.tap(width / 2, height / 2);
    else await page.mouse.click(width / 2, height / 2);
    for (const key of ['Space', 'Enter', 'ArrowRight', 'ArrowLeft', 'ArrowUp']) {
      await page.keyboard.down(key);
      await page.waitForTimeout(250);
      await page.keyboard.up(key);
    }
    const last = await page.screenshot({ path: join(out, `${name}-after-input.png`) });
    if (first.equals(last)) report('screen never changed: frozen or blank');

    const state = await page.evaluate(() => window.__game ?? null);
    console.log(`${name}: window.__game = ${JSON.stringify(state)}`);
    await context.close();
  }
} catch (e) {
  problems.push(e.message);
} finally {
  await browser.close();
}

if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log(`OK. Screenshots in ${out}/`);
