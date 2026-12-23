import { expect, test } from '@playwright/test';

test.describe('Tool - SSE Stream Parser', () => {
  test('reconstructs an OpenAI chat stream', async ({ page }) => {
    await page.goto('/sse-stream-parser');
    await expect(page).toHaveTitle(/SSE Stream Parser/);
    await page.getByTestId('sample-openai').click();
    await expect(page.getByTestId('sse-reconstructed')).toContainText('Hello world');
    await expect(page.getByTestId('sse-reconstructed')).toContainText('get_weather');
  });

  test('renders Simplified Chinese controls', async ({ page }) => {
    await page.goto('/zh/sse-stream-parser');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('SSE 流式响应解析器');
    await page.getByTestId('sample-anthropic').click();
    await expect(page.getByTestId('sse-reconstructed')).toContainText('Ticket classified.');
  });
});
