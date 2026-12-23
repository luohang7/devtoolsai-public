import { expect, test } from '@playwright/test';

test.describe('Production routing and bilingual SEO', () => {
  test('/c-lib renders the standard 404 page', async ({ page }) => {
    await page.goto('/c-lib');
    await expect(page.getByRole('heading', { name: /404/ })).toBeVisible();
    await expect(page.getByText(/does not seem to exist|似乎不存在/)).toBeVisible();
    await expect(page.locator('a[href="/c-lib"]')).toHaveCount(0);
  });

  test('desktop language switcher moves between English and Chinese token counter routes', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/llm-token-counter');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByTestId('language-switcher').click();
    await expect(page).toHaveURL(/\/zh\/llm-token-counter$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('LLM Token');
    await page.getByTestId('language-switcher').click();
    await expect(page).toHaveURL(/\/llm-token-counter$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('mobile language switcher stays visible and navigates to the equivalent route', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/llm-token-counter');
    await expect(page.getByTestId('language-switcher')).toBeVisible();
    await page.getByTestId('language-switcher').click();
    await expect(page).toHaveURL(/\/zh\/llm-token-counter$/);
    await expect(page.getByTestId('language-switcher')).toBeVisible();
  });

  test('/zh/ renders Simplified Chinese without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });

    await page.goto('/zh/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('DevToolsAI');
    await expect(page.getByText('AI 与大模型工具')).toBeVisible();
    await expect(page.getByText('常用开发工具')).toBeVisible();
    await expect(page.getByTestId('toggle-more-utilities')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://devtoolsai.dev/zh/');
    expect(errors).toEqual([]);
  });
});
