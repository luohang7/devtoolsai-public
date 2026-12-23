import { expect, test } from '@playwright/test';

test.describe('Homepage decluttering', () => {
  test('English homepage shows curated sections and collapsed utilities', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('home-ai-tools')).toContainText('AI & LLM Tools');
    await expect(page.getByTestId('home-ai-tools')).toContainText('Dirty JSON Fixer');
    await expect(page.getByTestId('home-top-tools')).toContainText('Top Developer Tools');
    await expect(page.getByTestId('home-core-tools')).toContainText('Core Tools');
    await expect(page.getByTestId('toggle-more-utilities')).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByTestId('more-utilities-grid')).toBeHidden();

    const collapsedToolLink = page.locator('a[href="/roman-numeral-converter"]');
    await expect(collapsedToolLink).toHaveCount(1);
    await expect(collapsedToolLink).not.toBeVisible();

    await page.getByTestId('toggle-more-utilities').click();
    await expect(page.getByTestId('toggle-more-utilities')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId('more-utilities-grid')).toBeVisible();
    await expect(page.getByTestId('more-utilities-grid')).toContainText('Roman numeral');
    await expect(collapsedToolLink).toHaveCount(1);
    await expect(collapsedToolLink).toBeVisible();
  });

  test('Chinese homepage localizes section headings', async ({ page }) => {
    await page.goto('/zh/');
    await expect(page.getByText('AI 与大模型工具')).toBeVisible();
    await expect(page.getByText('常用开发工具')).toBeVisible();
    await expect(page.getByText('核心工具')).toBeVisible();
    await expect(page.getByTestId('toggle-more-utilities')).toContainText('更多实用小工具');
    await expect(page.getByTestId('more-utilities-grid')).toBeHidden();

    const collapsedToolLink = page.locator('a[href="/zh/roman-numeral-converter"]');
    await expect(collapsedToolLink).toHaveCount(1);
    await expect(collapsedToolLink).not.toBeVisible();

    await page.getByTestId('toggle-more-utilities').click();
    await expect(collapsedToolLink).toBeVisible();
  });

  test('search still finds a collapsed utility tool', async ({ page }) => {
    await page.goto('/');

    const collapsedToolLink = page.locator('a[href="/roman-numeral-converter"]');
    await expect(collapsedToolLink).toHaveCount(1);
    await expect(collapsedToolLink).not.toBeVisible();

    await page.keyboard.press('Control+K');
    const palette = page.locator('.palette-modal');
    await expect(palette).toBeVisible();
    await palette.getByPlaceholder('Type to search a tool or a command...').fill('roman');
    await expect(palette.getByRole('option').filter({ hasText: 'Roman numeral converter' })).toBeVisible();
  });
});
