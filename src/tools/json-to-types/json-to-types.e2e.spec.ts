import { expect, test } from '@playwright/test';

test.describe('Tool - JSON to Types', () => {
  test('loads and converts sample JSON to TypeScript', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/json-to-types');
    await expect(page).toHaveTitle('JSON to TypeScript, Go, Pydantic, and Zod — Generate Types from JSON | DevToolsAI');
    await page.getByTestId('sample-object').click();
    await expect(page.getByTestId('types-output')).toContainText('export interface Root');
    expect(errors).toEqual([]);
  });

  test('shows a validation error for invalid JSON', async ({ page }) => {
    await page.goto('/json-to-types');
    await page.getByTestId('json-input').fill('{');
    await expect(page.getByTestId('json-error')).toContainText('Invalid JSON');
  });
});
