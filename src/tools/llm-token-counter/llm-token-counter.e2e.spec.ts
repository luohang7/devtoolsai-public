import { expect, test } from '@playwright/test';

test.describe('Tool - LLM Token Counter', () => {
  test('loads without page errors and estimates tokens', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));

    await page.goto('/llm-token-counter');
    await expect(page).toHaveTitle('LLM Token Counter & Cost Estimator — Compare GPT-6, Claude 5, Gemini 4, DeepSeek V4, and Grok 4.7 | DevToolsAI');
    await page.getByTestId('sample-prompt').click();
    await expect(page.getByTestId('token-count')).not.toHaveText('0');
    await expect(page.getByTestId('cost-table')).toContainText('GPT-6.3 Astra');
    await expect(page.getByTestId('cost-table')).toContainText('Claude Sonnet 5.6');
    await expect(page.getByTestId('cost-table')).toContainText('Grok 4.7');
    expect(errors).toEqual([]);
  });
});
