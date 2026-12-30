import { test, expect } from '@playwright/test';

test('all projects load locally with outside requests blocked', async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => r.request().url().startsWith(baseURL!) ? r.continue() : r.abort());
  page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
  await page.goto('/');
  await expect(page.locator('[data-ready]')).toBeVisible();
  const links = await page.locator('.index .entry').evaluateAll(items => items.map(el => el.getAttribute('href')!));
  expect(links.length).toBeGreaterThanOrEqual(6);
  const sources = await page.locator('.index .code-link').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')!));
  expect(new Set(sources).size).toBe(links.length);
  for (const [i, source] of sources.entries()) {
    await expect(page.locator('[data-code]')).toHaveAttribute('href', source);
    await expect(page.locator('[data-try]')).toHaveJSProperty('href', new URL(links[i],baseURL).href);
    await page.locator('.next').click();
  }
  expect(links.filter(path => path.includes('codetunes'))).toHaveLength(1);
  expect(links).not.toContain('/projects/qa/');
  for (const [i, url] of links.entries()) {
    await page.goto(url);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.following')).toHaveAttribute('href', links[(i+1)%links.length]);
    await expect(page.locator('.preview .controls')).toBeVisible();
    await expect(page.locator('.code-link')).toHaveAttribute('href', sources[i]);
    await expect(page.locator('[data-replay],button[data-motion]')).toHaveCount(0);

    expect(await page.locator('img').evaluateAll(images => images.every(img => img instanceof HTMLImageElement && img.naturalWidth > 0))).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test('contact, portrait and internship have dedicated destinations', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link',{name:'Contact'}).click();
  await expect(page.locator('#contact')).toBeInViewport();
  await expect(page.locator('#contact .mail')).toHaveAttribute('href', 'mailto:jestertiedra@gmail.com');
  await expect(page.locator('#contact a').filter({hasText:'LinkedIn'})).toHaveAttribute('href', 'https://www.linkedin.com/in/jester-carl-tiedra-182366250/');
  expect(await page.locator('.portrait-spread img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.goto('/projects/qa/');
  await expect(page).toHaveURL(/\/experience\/$/);
  await expect(page.locator('.history')).toContainText('Software QA Intern');
});

test('keyboard, history, rapid navigation and motion preferences', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('[data-ready]');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/projects\/network\//);
  await page.goBack();
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
  await page.locator('.next').click();
  await page.locator('.previous').click();
  await page.emulateMedia({ reducedMotion:'reduce' });
  await expect(page.locator('#tiedra-folio')).toHaveAttribute('data-motion-state','off');
  await page.locator('[data-title]').click();
  await expect(page.locator('h1')).toHaveText('Enterprise Network Architecture');
  await expect(page.locator('[data-replay]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(new URL('/',page.url()).href);
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
});

test('drag, reverse, resize and use a control without an accidental page open', async ({ page }) => {
  await page.goto('/');
  const box = (await page.locator('[data-ready]').boundingBox())!;
  const y = box.y + 16;
  await page.mouse.move(box.width*.55,y);
  await page.mouse.down();
  await page.mouse.move(box.width*.63,y,{steps:5});
  await page.mouse.move(box.width*.28,y,{steps:15});
  await page.mouse.up();
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
  await page.setViewportSize({width:850,height:940});
  await page.locator('[data-ping]').click();
  await page.emulateMedia({ reducedMotion:'reduce' });
  await expect(page.locator('[data-result]')).toContainText('Timeout');
  await page.locator('[data-route-state=restored]').click();
  await page.locator('[data-ping]').click();
  await expect(page.locator('[data-result]')).toContainText('Reply received');
  await page.locator('[data-try]').click();
  await expect(page).toHaveURL(/network\//);
  await expect(page.locator('[data-route-state=restored]')).toHaveAttribute('aria-pressed','true');
});

test('CodeTunes preserves the selected lab and updates linked list, stack and queue', async ({ page }) => {
  await page.goto('/');
  await page.locator('.disc').nth(2).click();
  await page.locator('[data-remove]').click();
  await expect(page.locator('[data-log]')).toContainText('02 now links to 04');
  await page.locator('.frame[aria-current] .expand').click();
  await expect(page).toHaveURL(/codetunes\//);
  await expect(page.locator('.disc')).toHaveCount(3);
  await page.locator('[data-lab=stack]').click();
  await page.locator('[data-add]').click();
  await expect(page.locator('[data-add]')).toBeDisabled();
  await page.locator('[data-remove]').click();
  await expect(page.locator('[data-log]')).toContainText('Removed 05');
  await page.locator('[data-lab=queue]').click();
  await page.locator('[data-remove]').click();
  await expect(page.locator('[data-log]')).toContainText('Removed 01');
  await page.locator('[data-reset]').click();
  await expect(page.locator('.disc')).toHaveCount(4);
});

test('membership limits, missing details and service fallback work on sample inputs', async ({ page }) => {
  await page.goto('/projects/novamart/');
  await page.locator('[data-days="30"]').click();
  await expect(page.locator('[data-decision]')).toHaveText('Within window');
  await page.locator('#age').press('End');
  await expect(page.locator('[data-decision]')).toHaveText('Window closed');
  await page.locator('[data-days=""]').click();
  await expect(page.locator('[data-decision]')).toHaveText('Manual review');
  await page.goto('/projects/chatbot-evaluation/');
  await page.locator('[data-question]').last().check();
  await expect(page.locator('[data-reply]')).toContainText('Ready for review');
  await page.locator('[data-question]').nth(1).uncheck();
  await expect(page.locator('[data-reply]')).toContainText('What did you do');
  await page.goto('/projects/customer-support/');
  await expect(page.locator('[data-price]')).toHaveText('$99.00');
  await page.locator('[data-online]').uncheck();
  await expect(page.locator('[data-price]')).toHaveText('$135.00 estimate');
  await expect(page.locator('[data-savings]')).toContainText('4,250 points remain');
  await page.locator('[data-online]').check();
  await page.locator('#points').press('End');
  await expect(page.locator('[data-price]')).toHaveText('$67.50');
});

test('horizontal wheel wraps to the analysis and a chart filter follows the project', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-ready]').hover();
  await page.mouse.wheel(-200,0);
  await expect(page.locator('[data-title]')).toHaveText('Fragrance Ratings');
  await page.locator('[data-threshold]').nth(2).click();
  await expect(page.locator('[data-sample]')).toHaveText('278 of 1,060 brands');
  await page.locator('[aria-current=true] .controls h2').click();
  await expect(page).toHaveURL(/fragrance-ratings\//);
  await expect(page.locator('[data-rating]')).toContainText('17,424 fragrances');
});

test('touch, small screens, reduced motion and keyboard magnifier', async ({ browser, baseURL }) => {
  const page = await browser.newPage({baseURL, hasTouch:true, reducedMotion:'reduce', viewport:{width:320,height:640}});
  await page.goto('/');
  await expect(page.locator('#tiedra-folio')).toHaveAttribute('data-motion-state','off');
  await page.locator('[data-add]').tap();
  await expect(page.locator('.disc')).toHaveCount(5);
  for (let i=0; i<6; i++) {
    const preview = page.locator('.frame[aria-current] .preview');
    expect(await preview.evaluate(el => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight)).toBe(true);
    await page.locator('.next').tap();
  }
  await page.locator('.next').tap();
  await page.locator('[data-try]').tap();
  await expect(page.locator('[data-replay]')).toBeHidden();
  for (const key of ['capture', 'first', 'second', 'map']) {
    await page.locator('[data-view=' + key + ']').tap();
    const image = page.locator('.inspect img:visible');
    await expect(image).toHaveAttribute('data-picture', key);
    await expect(page.locator('[data-original]')).toHaveJSProperty('href', new URL((await image.getAttribute('src'))!,baseURL).href);
    expect(await image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThanOrEqual(1680);
    await page.locator('.inspect').tap();
    await expect(page.locator('.lens')).toBeVisible();
    await expect(page.locator('.lens')).toHaveCSS('background-image',new RegExp((await image.getAttribute('src'))!));
  }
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
  await page.locator('.index .entry').first().click();
  await expect(page.locator('h1')).toHaveText('CodeTunes');
  await expect(page.locator('.application')).toBeVisible();
  await page.close();
});

test('selecting a neighboring preview animates to a case and back to the same project', async ({ page }) => {
  const errors:string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.addEventListener('pagereveal', event => {
      if ('viewTransition' in event) {
        const transition = event.viewTransition as ViewTransition | null;
        transition?.ready.then(() => { document.documentElement.dataset.arrived = 'true'; });
      }
    });
  });
  await page.goto('/');
  await page.waitForSelector('[data-ready]');
  const size = page.viewportSize()!;
  const box = (await page.locator('[data-ready]').boundingBox())!;
  await page.mouse.click(size.width*.91, box.y + box.height/2);
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
  await page.locator('.frame[aria-current] .expand').click();
  await expect(page).toHaveURL(/projects\/network\//);
  await expect(page.locator('html')).toHaveAttribute('data-arrived','true');
  await page.getByRole('link',{name:'All projects'}).click();
  await expect(page.locator('[data-title]')).toHaveText('Enterprise Network Architecture');
  await expect(page.locator('html')).toHaveAttribute('data-arrived','true');
  expect(errors).toEqual([]);
});
