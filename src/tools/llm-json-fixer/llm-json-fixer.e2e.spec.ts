import { expect, test } from '@playwright/test';

test.describe('Tool - Dirty JSON Fixer', () => {
  test('repairs fenced LLM JSON on the English page', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/llm-json-fixer');
    await expect(page).toHaveTitle(/Dirty JSON Fixer/);
    await page.getByTestId('sample-fenced').click();
    await expect(page.getByTestId('json-fixer-output')).toContainText('Ada Lovelace');
    await expect(page.getByTestId('json-fixer-log')).toContainText('Extracted JSON');
    expect(errors).toEqual([]);
  });

  test('renders Simplified Chinese controls', async ({ page }) => {
    await page.goto('/zh/llm-json-fixer');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('大模型脏 JSON 修复器');
    await expect(page.getByTestId('sample-python')).toContainText('Python 字典示例');
    await page.getByTestId('sample-python').click();
    await expect(page.getByTestId('json-fixer-output')).toContainText('grace');
  });
});
