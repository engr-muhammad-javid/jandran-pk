// Start the production build locally before running this script.
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const base = new URL(process.env.QA_BASE_URL || 'http://localhost:3000');
const output = new URL('../docs/', import.meta.url);
await mkdir(output, { recursive: true });
const chrome = await launch({
  chromePath: process.env.CHROME_PATH || chromium.executablePath(),
  chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'],
});
const rows = [];
try {
  for (const route of ['/', ...Array.from({ length: 6 }, (_, i) => '/concept-0' + (i + 1) + '/')]) {
    const report = await lighthouse(new URL(route, base).href, {
      port: chrome.port, logLevel: 'error', output: 'json', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    if (!report || report.lhr.runtimeError) throw new Error('Lighthouse failed for ' + route);
    const result = report.lhr;
    rows.push({
      route, lighthouse: result.lighthouseVersion, measured: result.fetchTime,
      categories: Object.fromEntries(Object.entries(result.categories).map(([key, category]) => [key, Math.round(category.score * 100)])),
      failedAudits: Object.values(result.audits).filter(audit => typeof audit.score === 'number' && audit.score < 0.9).map(audit => audit.id),
      lcpMs: result.audits['largest-contentful-paint'].numericValue,
      cls: result.audits['cumulative-layout-shift'].numericValue,
    });
    console.log(route, rows.at(-1).categories);
  }
  await writeFile(new URL('LIGHTHOUSE_RESULTS.json', output), JSON.stringify(rows, null, 2) + '\n');
} finally {
  await chrome.kill();
}
