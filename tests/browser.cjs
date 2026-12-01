/** Run against an already running production build. No external browser services. */
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const sharp = require('sharp');

const base = new URL(process.env.QA_BASE_URL || 'http://localhost:3000');
const widths = [375, 390, 768, 1024, 1440, 1920];
const slugs = ['about', 'values', 'products-services', 'fuel-stations', 'hse', 'opportunities', 'gallery', 'careers', 'contact', 'privacy'];
const homes = Array.from({ length: 6 }, (_, index) => '/concept-0' + (index + 1));
const routes = ['/', ...homes, ...homes.slice(3).flatMap(home => slugs.map(slug => home + '/' + slug))];
const project = path.resolve(__dirname, '..');
const results = { started: new Date().toISOString(), widths, checks: [], metrics: [], consoleErrors: [] };
const failures = [];
async function check(name, fn) {
  try {
    await fn();
    results.checks.push({ name, passed: true });
  } catch (error) {
    const message = error.message.split('\n').slice(0, 5).join('\n');
    results.checks.push({ name, passed: false, message });
    failures.push(name);
    console.error(name, message);
  }
}
async function visit(page, route) {
  const response = await page.goto(new URL(route, base).href, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200, route);
  await page.evaluate(() => document.fonts.ready);
}
async function writeCapture(page, label) {
  const buffer = await page.screenshot({ animations: 'disabled' });
  const dest = path.join(project, 'public/previews', label + '.webp');
  await sharp(buffer).webp({ quality: 90 }).toFile(dest);
  await fs.mkdir(path.join(project,'out/previews'),{recursive:true});
  await fs.copyFile(dest,path.join(project,'out/previews',label+'.webp'));
}
async function main() {
  await fs.mkdir(path.join(project, 'public/previews'), { recursive: true });
  await fs.mkdir(path.join(project, 'docs'), { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: process.env.CHROME_PATH ? ['--no-sandbox', '--disable-dev-shm-usage'] : [],
  });
  try {
    results.browser = browser.version();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(4500);
    const unexpected = [];
    let intentional404 = false;
    page.on('pageerror', error => results.consoleErrors.push({ route: new URL(page.url()).pathname, message: error.message }));
    page.on('console', message => {
      if (message.type() === 'error' && !intentional404) results.consoleErrors.push({ route: new URL(page.url()).pathname, message: message.text() });
    });
    page.on('request', request => {
      if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== base.origin) unexpected.push(request.url());
    });

    const titles = new Set();
    const descriptions = new Set();
    await check('Capture all six real desktop and mobile homepages', async () => {
      for (const [index, home] of homes.entries()) {
        for (const [device, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
          await page.setViewportSize({ width, height });
          await visit(page, home);
          await page.evaluate(async () => {
            await Promise.all([...document.images].filter(img => img.loading !== 'lazy').map(img => img.decode().catch(() => {})));
          });
          assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
          await writeCapture(page, device + '-' + (index + 1));
        }
      }
    });
    for (const route of routes) {
      await check('Direct route, semantics and link targets ' + route, async () => {
        await visit(page, route);
        const state = await page.evaluate(() => ({
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          robots: document.querySelector('meta[name="robots"]')?.content,
          titleOG: document.querySelector('meta[property="og:title"]')?.content,
          lang: document.documentElement.lang,
          h1: document.querySelectorAll('h1').length,
          imgNoAlt: [...document.images].filter(img => !img.hasAttribute('alt')).length,
          brokenImages: [...document.images].filter(img => img.complete && !img.naturalWidth).map(img => img.getAttribute('src')),
          anchors: [...document.querySelectorAll('a[href]')].map(link => link.href).filter(href => {
            const dest = new URL(href);
            return dest.pathname === location.pathname && dest.hash && !document.getElementById(decodeURIComponent(dest.hash.slice(1)));
          }),
          links: [...document.querySelectorAll('a[href]')].map(link => link.href),
        }));
        assert(state.title && !titles.has(state.title), 'Missing or duplicate title: ' + state.title);
        titles.add(state.title);
        assert(state.description && !descriptions.has(state.description), 'Missing or duplicate description');
        descriptions.add(state.description);
        assert(state.titleOG, 'Missing Open Graph title');
        assert.match(state.robots, /noindex/i);
        assert.match(state.lang, /^en/i);
        assert.equal(state.h1, 1);
        assert.equal(state.imgNoAlt, 0);
        assert.deepEqual(state.brokenImages, []);
        assert.deepEqual(state.anchors, []);
        for (const href of state.links) {
          const target = new URL(href);
          const pathname = target.pathname.replace(/\/$/, '') || '/';
          if (target.origin === base.origin && !pathname.includes('.')) assert(routes.includes(pathname), 'Unknown route ' + pathname);
        }
      });
    }

    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      for (const route of routes) {
        await check(width + 'px horizontal fit ' + route, async () => {
          await visit(page, route);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          assert(overflow <= 1, 'Horizontal overflow: ' + overflow + 'px');
        });
      }
    }
    await check('Controls, validation, privacy and directory', async () => {
      await require('./interactions.cjs')(page, base);
    });
    intentional404 = true;
    await check('Unknown route returns a real 404 with recovery navigation', async () => {
      const result = await page.goto(new URL('/unpublished-example-page', base).href);
      assert.equal(result.status(), 404);
      assert(await page.locator('a[href="/"]').count());
    });
    await check('Zero console errors', () => assert.deepEqual(results.consoleErrors, []));
    await check('Zero requests to third-party origins', () => assert.deepEqual(unexpected, []));
  } finally {
    await browser.close();
    results.ended = new Date().toISOString();
    await fs.writeFile(path.join(project, 'docs/QA_BROWSER_RESULTS.json'), JSON.stringify(results, null, 2) + '\n');
  }
  console.log((results.checks.length - failures.length) + '/' + results.checks.length + ' checks passed');
  if (failures.length) process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
