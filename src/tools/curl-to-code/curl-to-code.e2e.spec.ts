import { expect, test } from '@playwright/test';

test.describe('Tool - cURL to Code', () => {
  test('converts a sample POST command to fetch', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/curl-to-code');
    await expect(page).toHaveTitle('cURL to Fetch, Axios, and Python Requests Converter | DevToolsAI');
    await page.getByTestId('sample-post').click();
    await expect(page.getByTestId('curl-output')).toContainText('await fetch');
    await expect(page.getByTestId('curl-output')).toContainText('POST');
    expect(errors).toEqual([]);
  });
});
