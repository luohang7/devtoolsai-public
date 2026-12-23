import { expect, test } from '@playwright/test';

test.describe('Tool - LLM Schema Generator', () => {
  test('generates an OpenAI structured output schema', async ({ page }) => {
    await page.goto('/llm-schema-generator');
    await expect(page).toHaveTitle(/LLM Schema Generator/);
    await page.getByTestId('sample-lead').click();
    await expect(page.getByTestId('schema-output')).toContainText('json_schema');
    await expect(page.getByTestId('schema-output')).toContainText('fullName');
  });

  test('renders Simplified Chinese controls', async ({ page }) => {
    await page.goto('/zh/llm-schema-generator');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Schema 生成器');
    await expect(page.getByText('线索提取示例')).toBeVisible();
  });
});
