import { expect, test } from '@playwright/test';

const cases = [
  {
    path: '/llm-token-counter',
    english: ['Load sample prompt', 'Prompt or completion text', 'Copy summary'],
    chinese: ['加载示例提示词', '提示词或补全文本', '复制摘要'],
  },
  {
    path: '/json-prettify',
    english: ['Sort keys', 'Indent size', 'Your raw JSON'],
    chinese: ['按键名排序', '缩进空格数', '原始 JSON'],
  },
  {
    path: '/jwt-parser',
    english: ['JWT to decode'],
    chinese: ['待解码的 JWT'],
    englishPlaceholder: 'Put your token here',
    chinesePlaceholder: '在此粘贴 Token',
  },
  {
    path: '/json-to-types',
    english: ['Sample object', 'JSON input', 'Root type name'],
    chinese: ['示例对象', 'JSON 输入', '根类型名称'],
  },
  {
    path: '/curl-to-code',
    english: ['Sample GET', 'curl command', 'Sample POST JSON'],
    chinese: ['示例 GET', 'curl 命令', '示例 POST JSON'],
  },
  {
    path: '/prompt-template-editor',
    english: ['Prompt template', 'Copy rendered prompt', 'Collapse redundant whitespace'],
    chinese: ['提示词模板', '复制渲染结果', '合并多余空白'],
  },
  {
    path: '/text-diff',
    english: ['original text', 'modified text'],
    chinese: ['原始文本', '修改后文本'],
  },
  {
    path: '/safelink-decoder',
    english: ['Error: Invalid SafeLinks URL provided'],
    chinese: ['错误：提供的 SafeLinks 链接无效'],
  },
  {
    path: '/llm-json-fixer',
    english: ['Fenced JSON sample', 'Repair log'],
    chinese: ['代码块 JSON 示例', '修复日志'],
  },
  {
    path: '/llm-schema-generator',
    english: ['Lead extraction sample', 'Schema options'],
    chinese: ['线索提取示例', 'Schema 选项'],
  },
  {
    path: '/sse-stream-parser',
    english: ['OpenAI chat stream sample', 'Reconstructed output'],
    chinese: ['OpenAI 对话流示例', '还原结果'],
  },
  {
    path: '/mcp-config-validator',
    english: ['Cursor template', 'Quick server builder'],
    chinese: ['Cursor 模板', '快速添加服务'],
  },
];

test.describe('Tool widget localization', () => {
  for (const item of cases) {
    test(`${item.path} stays English`, async ({ page }) => {
      await page.goto(item.path);
      for (const label of item.english) {
        await expect(page.getByText(label, { exact: false }).first()).toBeVisible();
      }
      if (item.englishPlaceholder) {
        await expect(page.getByPlaceholder(item.englishPlaceholder, { exact: false })).toBeVisible();
      }
      for (const label of item.chinese) {
        await expect(page.getByText(label, { exact: false })).toHaveCount(0);
      }
    });

    test(`/zh${item.path} renders Simplified Chinese controls`, async ({ page }) => {
      await page.goto(`/zh${item.path}`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
      for (const label of item.chinese) {
        await expect(page.getByText(label, { exact: false }).first()).toBeVisible();
      }
      if (item.chinesePlaceholder) {
        await expect(page.getByPlaceholder(item.chinesePlaceholder, { exact: false })).toBeVisible();
      }
      for (const label of item.english) {
        await expect(page.getByText(label, { exact: false })).toHaveCount(0);
      }
    });
  }
});
