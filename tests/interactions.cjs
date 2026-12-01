const assert = require('node:assert/strict');

/** Synthetic browser inputs never enter a real contact or dealership enquiry. */
module.exports = async function interactions(page, base) {
  const visit = path => page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  const traffic = [];
  const record = req => traffic.push({ method: req.method(), path: req.url() });
  await page.setViewportSize({ width: 390, height: 844 });
  await visit('/');
  await page.getByRole('button', { name: 'Multi-page websites' }).click();
  assert.equal(await page.locator('.jp-cards article').count(), 3);
  assert.match(await page.locator('.jp-cards h3').first().innerText(), /Industrial Excellence/);
  await page.getByRole('button', { name: 'Single-page websites' }).click();
  assert.equal(await page.locator('.jp-cards article').count(), 3);
  await page.getByRole('button', { name: 'All concepts' }).click();
  assert.equal(await page.locator('.jp-cards article').count(), 6);
  await page.locator('.jp-cards article').last().getByRole('button', { name: 'Preview' }).click();
  await page.getByRole('button', { name: 'Mobile', exact: true }).click();
  assert.equal(await page.locator('.jp-screen img').getAttribute('src'), '/previews/mobile-6.webp');
  await visit('/concept-01');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('navigation', {name:'Primary'}).getByRole('link',{name:'Services'}).click();
  assert.equal(await page.getByRole('button', {name:'Menu',exact:true}).getAttribute('aria-expanded'), 'false');
  await visit('/concept-03');
  const chapters = page.getByRole('group', {name:'Choose an audience'}).getByRole('button');
  await chapters.nth(1).click();
  assert.equal(await chapters.nth(1).getAttribute('aria-pressed'), 'true');
  await visit('/concept-04/contact');
  const name = page.getByLabel('Your name');
  const email = page.getByLabel('Email address');
  const message = page.getByLabel('Your enquiry');
  const submit = page.getByRole('button', { name: 'Check enquiry' });
  page.on('request', record);
  try {
    await submit.click();
    assert.equal(await page.locator('form [aria-invalid="true"]').count(), 3);
    assert(await name.evaluate(el => el === document.activeElement));
    await name.fill('Review sample');
    await email.fill('invalid');
    await message.fill('Example for management review');
    await submit.click();
    assert.equal(await email.getAttribute('aria-invalid'), 'true');
    assert(await email.evaluate(el => el === document.activeElement));
    await email.fill('review@example.invalid');
    await submit.click();
    assert.match(await page.locator('form [role=status]').innerText(), /passed validation/i);
    assert.equal(await page.locator('form [aria-invalid="true"]').count(), 0);
    assert.deepEqual(traffic, [], 'Contact form created network traffic');
  } finally {
    page.off('request', record);
  }

  await visit('/concept-05/gallery');
  const opener = page.getByRole('button', { name: /^Enlarge / }).first();
  await opener.click();
  const dialog = page.getByRole('dialog');
  assert(await dialog.isVisible());
  const first = await dialog.locator('img').getAttribute('src');
  await page.keyboard.press('ArrowRight');
  assert.notEqual(await dialog.locator('img').getAttribute('src'), first);
  await dialog.getByRole('button', { name: 'Previous' }).click();
  assert.equal(await dialog.locator('img').getAttribute('src'), first);
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(), 0);
  assert(await opener.evaluate(el => el === document.activeElement));

  await visit('/concept-06/fuel-stations');
  const directory = page.locator('.jw-directory');
  const cards = directory.locator('article');
  const count = await cards.count();
  assert(count > 1);
  await directory.getByLabel('Search stations').fill('  laHORe ');
  assert.equal(await cards.count(), 1);
  await directory.getByLabel('Province').selectOption('Sindh');
  assert.equal(await cards.count(), 0);
  assert(await directory.getByText(/no samples match/i).isVisible());
  await directory.getByRole('button', { name: 'Clear filters' }).click();
  assert.equal(await cards.count(), count);
  await directory.getByLabel('Province').selectOption('Sindh');
  await directory.getByLabel('Fuel type').selectOption('Petrol');
  assert.equal(await cards.count(), 0);
  await directory.getByLabel('Fuel type').selectOption('High-speed diesel');
  assert.equal(await cards.count(), 1);
};
