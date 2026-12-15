const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const {journey} = require('./journey.cjs');

async function main() {
  const [mode, url, limit] = process.argv.slice(2);
  if (Number(process.versions.node.split('.')[0]) < 22) throw Error('Node 22+ required');
  const expected = require('../package.json').devDependencies['playwright-core'];
  if (require('playwright-core/package.json').version !== expected) throw Error('Run npm ci to install the pinned Playwright version');
  const browser = await chromium.launch(process.env.CHROME_PATH
    ? {executablePath: process.env.CHROME_PATH} : {channel: 'chrome'});
  try {
    if (mode === 'doctor') {
      console.log('Chromium', browser.version(), 'Playwright', require('playwright-core/package.json').version);
      return;
    }
    const touch = mode === 'mobile';
    const context = await browser.newContext(touch
      ? {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}
      : {viewport: {width: 1280, height: 800}});
    const errors = [];
    if (mode === 'offline') {
      await context.setOffline(true);
      await context.route(/^https?:/, route => {
        errors.push('Network dependency: ' + route.request().url());
        return route.abort();
      });
    }
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('requestfailed', r => errors.push('Failed request: ' + r.url()));
    page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const durations = [];
    for (let i = 0; i < (mode === 'perf' ? 5 : 1); i++) {
      await page.goto(url, {waitUntil: 'load'});
      await journey(page, touch);
      if (touch) {
        const dims = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
        assert.deepEqual(dims, [390, 390], 'Horizontal viewport overflow or missing viewport meta');
      }
      if (mode === 'perf') {
        const ms = await page.evaluate(() => performance.getEntriesByType('navigation')[0].loadEventEnd);
        assert.ok(Number.isFinite(ms) && ms > 0, 'Missing load timing');
        durations.push(ms);
      }
    }
    assert.deepEqual(errors, []);
    if (durations.length) {
      const worst = Math.max(...durations);
      console.log(JSON.stringify({metric:'navigation.loadEventEnd', unit:'ms', browser:browser.version(), samples:durations, worst}));
      if (limit !== undefined) assert.ok(worst <= Number(limit), 'Navigation budget exceeded');
    } else console.log('Verified', mode, 'journey');
  } finally { await browser.close(); }
}
main().catch(e => {console.error(e.message); process.exitCode = 1;});
