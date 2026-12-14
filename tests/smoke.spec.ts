import { expect, test } from '@playwright/test';

test.describe('Smoke: базовая работоспособность и анти-слоп аудит', () => {
  test('страница открывается, картинки загружены, ошибок и типографических штампов нет', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    const response = await page.goto('/', { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);

    const title = await page.title();
    expect(title.trim().length).toBeGreaterThan(5);

    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();

    const header = page.locator('header');
    await expect(header).toBeVisible();
    const headerBox = await header.boundingBox();
    expect(headerBox).not.toBeNull();
    expect(headerBox!.height).toBeLessThanOrEqual(80);

    for (const selector of ['#hero', '#about', '#motion', '#cases', '#services', '#faq', '#contact', 'footer']) {
      await expect(page.locator(selector)).toBeVisible();
    }

    // Проверка встроенной композиции HyperFrames
    const player = page.locator('hyperframes-player');
    await expect(player).toBeVisible();
    const playerBox = await player.boundingBox();
    expect(playerBox).not.toBeNull();
    expect(playerBox!.width).toBeGreaterThan(200);
    expect(playerBox!.height).toBeGreaterThan(100);

    const hfHtml = await page.request.get('/hyperframes/intro-motion/index.html');
    expect(hfHtml.status()).toBe(200);
    const hfGsap = await page.request.get('/hyperframes/intro-motion/gsap.min.js');
    expect(hfGsap.status()).toBe(200);

    // Прокрутка для подгрузки lazy-изображений и проверки всех <img>
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((resolve) => setTimeout(resolve, 250));
      window.scrollTo(0, 0);
    });

    const imageStates = await page.locator('img').evaluateAll((images) =>
      images.map((img) => ({
        src: img.getAttribute('src'),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      })),
    );
    expect(imageStates.length).toBeGreaterThanOrEqual(4);
    for (const img of imageStates) {
      expect(img.complete, `Изображение ${img.src} не загрузилось`).toBe(true);
      expect(img.naturalWidth, `Изображение ${img.src} имеет нулевую ширину`).toBeGreaterThan(0);
    }

    // Анти-слоп аудит видимого текста
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toContain('—');
    expect(bodyText).not.toContain('–');
    expect(bodyText.toLowerCase()).not.toContain('lorem ipsum');
    expect(bodyText.toLowerCase()).not.toContain('john doe');
    expect(bodyText.toLowerCase()).not.toContain('acme');

    expect(consoleErrors, `Ошибки console.error: ${consoleErrors.join('; ')}`).toEqual([]);
    expect(pageErrors, `Ошибки pageerror: ${pageErrors.join('; ')}`).toEqual([]);
  });

  test('нет горизонтального переполнения на десктопе и мобильном экране', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(desktopOverflow).toBe(true);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(mobileOverflow).toBe(true);
  });
});
