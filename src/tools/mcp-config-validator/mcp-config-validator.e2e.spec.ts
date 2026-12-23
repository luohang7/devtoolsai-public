import { expect, test } from '@playwright/test';

test.describe('Tool - MCP Config Validator', () => {
  test('validates a Cursor template and can add a server', async ({ page }) => {
    await page.goto('/mcp-config-validator');
    await expect(page).toHaveTitle(/MCP Config Validator/);
    await page.getByTestId('template-cursor').click();
    await expect(page.getByTestId('mcp-status')).toContainText('Config looks valid');
    await page.getByTestId('mcp-add-server').click();
    await expect(page.getByTestId('mcp-input')).toHaveValue(/fetch/);
  });

  test('renders Simplified Chinese controls', async ({ page }) => {
    await page.goto('/zh/mcp-config-validator');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('MCP 配置校验与生成器');
    await expect(page.getByTestId('mcp-status')).toContainText('配置看起来有效');
  });
});
