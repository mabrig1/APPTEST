// Browser tests for the Chidex storefront. Not part of `npm test` (CI runs offline unit checks only).
// Run: npm i --no-save @playwright/test && npx playwright test -c tests/e2e/playwright.config.mjs
import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.goto('/chidex/');
});

test('hero renders and the 3D scene mounts (or the photo collage stays)', async ({page}) => {
  await expect(page.getByRole('heading', {level: 1})).toContainText('Get it fixed.');
  const art = page.locator('#hero-art');
  await expect(art).toBeVisible();
  await page.waitForTimeout(2500);
  const is3d = await art.evaluate(el => el.classList.contains('is-3d'));
  if (is3d) await expect(page.locator('#hero3d canvas')).toHaveCount(1);
  else await expect(page.locator('.tile img').first()).toBeVisible();
});

test('category tile jumps to the matching department', async ({page}) => {
  await page.getByRole('button', {name: /Repairs Screens, batteries, ports/}).click();
  await expect(page.locator('#sections [aria-selected="true"]')).toHaveText('Repairs');
  await expect(page.locator('#products .card')).toHaveCount(7);
});

test('search filters and shows an empty state', async ({page}) => {
  await page.getByRole('searchbox', {name: 'Search the catalogue'}).fill('oraimo');
  await expect(page.locator('#products .card')).toHaveCount(2);
  await page.getByRole('searchbox', {name: 'Search the catalogue'}).fill('zzz');
  await expect(page.locator('#products')).toContainText('Nothing matches');
});

test('enquiry list builds a WhatsApp message', async ({page}) => {
  await page.locator('#products .add').first().click();
  await page.locator('#products .add').nth(1).click();
  await expect(page.locator('#basket-count')).toHaveText('2');
  await page.locator('#basket').click();
  const href = await page.locator('#send-wa').getAttribute('href');
  expect(decodeURIComponent(href)).toContain('1 × 1st Eagle E40 PD Power Bank 40,000mAh');
});

test('delivery demo reaches the camera proof step', async ({page}) => {
  await page.locator('#products .add').first().click();
  await page.locator('#basket').click();
  await page.locator('#start-order').click();
  while (await page.locator('#advance').count()) await page.locator('#advance').click();
  await expect(page.locator('#camera')).toHaveAttribute('capture', 'environment');
  await expect(page.locator('#complete')).toBeDisabled();
});

test('no console errors on load', async ({page}) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.reload();
  await page.waitForTimeout(2000);
  expect(errors).toEqual([]);
});
