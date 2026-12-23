import { expect, test } from '@playwright/test';

test.describe('Tool - UTM Link Builder', () => {
  test('builds a tagged URL from presets', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/utm-link-builder');
    await expect(page).toHaveTitle('Bulk UTM Link Builder — Campaign URLs with Presets and CSV Export | DevToolsAI');
    await page.getByTestId('preset-newsletter').click();
    await expect(page.getByTestId('generated-url')).toHaveValue(/utm_source=newsletter/);
    await expect(page.getByTestId('generated-url')).toHaveValue(/utm_medium=email/);
    expect(errors).toEqual([]);
  });
});
