import { expect, test } from '@playwright/test';

test.describe('Tool - SVG Optimizer', () => {
  test('optimizes sample SVG and shows a preview', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/svg-optimizer-converter');
    await expect(page).toHaveTitle('SVG Optimizer & JSX Converter — Minify SVG, React Components, and Data URIs | DevToolsAI');
    await expect(page.getByTestId('svg-preview')).toBeVisible();
    await expect(page.getByTestId('svg-output')).toContainText('<svg');
    await expect(page.getByTestId('svg-size')).toContainText('saved');
    expect(errors).toEqual([]);
  });
});
