import { test, expect } from '@playwright/test';

test('every cover has a local page and a working image', async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(baseURL!) ? route.continue() : route.abort());
  page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
  await page.goto('/');
  await expect(page.locator('[data-ready]')).toBeVisible();
  const links = await page.locator('.frame').evaluateAll(items => items.map(el => el.getAttribute('href')!));
  expect(links.length).toBeGreaterThanOrEqual(7);
  expect(links.filter(path => path.includes('codetunes'))).toHaveLength(1);
  for (const [i, url] of links.entries()) {
    await page.goto(url);
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
    await expect(page.locator('.following')).toHaveAttribute('href', links[(i+1)%links.length]);
    expect(await page.locator('img').evaluateAll(images => images.every(img => img instanceof HTMLImageElement && img.naturalWidth > 0))).toBeTruthy();
  }
  await page.goto('/about/');
  await expect(page.getByRole('heading', {level: 1})).toContainText('Tiedra');
  expect(errors).toEqual([]);
});

test('keyboard, history, rapid navigation and motion preferences', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('[data-ready]');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-title]')).toHaveText('CodeTunes');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/projects\/codetunes\//);
  await page.goBack();
  await expect(page.locator('[data-title]')).toHaveText('CodeTunes');
  await page.locator('.next').click();
  await page.locator('.previous').click();
  await page.locator('button[data-motion]').click();
  await expect(page.locator('button[data-motion]')).toHaveAttribute('aria-pressed','false');
  await page.locator('[data-title]').click();
  await expect(page.getByRole('heading', {level:1})).toHaveText('CodeTunes');
  await expect(page.locator('[data-replay]')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('[data-title]')).toHaveText('CodeTunes');
});

test('dragging moves the gallery without opening a project', async ({ page }) => {
  await page.goto('/');
  const box = (await page.locator('[data-ready]').boundingBox())!;
  const y = box.y + box.height/2;
  await page.mouse.move(box.width*.55,y);
  await page.mouse.down();
  await page.mouse.move(box.width*.28,y,{steps:15});
  await page.mouse.up();
  await expect(page.locator('[data-title]')).toHaveText('CodeTunes');
  await page.locator('button[data-motion]').click();
  await page.locator('.frame[aria-current=true]').click();
  await expect(page).toHaveURL(/codetunes\//);
});

test('touch layout, reduced motion and accessible diagram inspection', async ({ browser, baseURL }) => {
  const page = await browser.newPage({baseURL, hasTouch: true, reducedMotion:'reduce', viewport:{width:320,height:640}});
  await page.goto('/');
  await expect(page.locator('button[data-motion]')).toBeDisabled();
  await page.locator('.frame[aria-current=true]').tap();
  await expect(page.locator('[data-replay]')).toBeHidden();
  await page.locator('[data-view=close]').tap();
  await page.locator('.inspect').tap();
  await expect(page.locator('.lens')).toBeVisible();
  await page.locator('.inspect').press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('.lens')).toBeHidden();
  await expect(page).toHaveURL(/network\//);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.close();
});

test('project index and case studies work without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({baseURL, javaScriptEnabled:false});
  await page.goto('/');
  await page.locator('summary').click();
  await page.locator('.index a').nth(1).click();
  await expect(page.locator('h1')).toHaveText('CodeTunes');
  await page.close();
});
