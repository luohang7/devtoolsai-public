import { expect, test } from '@playwright/test';

test.describe('Tool - Prompt Template Editor', () => {
  test('renders variables and shows compression savings', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/prompt-template-editor');
    await expect(page).toHaveTitle('Prompt Template Editor & Compressor — Fill {{variables}} and Shrink Prompts | DevToolsAI');
    await page.getByTestId('preset-code-review').click();
    await page.getByTestId('var-language').fill('Go');
    await expect(page.getByTestId('rendered-output')).toContainText('Go');
    await expect(page.getByTestId('savings-badge')).toContainText('Saved');
    expect(errors).toEqual([]);
  });
});
