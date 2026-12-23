import { describe, expect, it } from 'vitest';
import { coreToolPaths, countSeoChars, countSeoWords, getToolSeoContent } from './tool-seo';
import { toolCatalog } from './catalog';
import { zhCoreToolSeo } from './zh-core-content';
import { getZhToolCopy } from './zh-tool-copy';

const englishSentence = /\b(?:the|and|with|from|your|this|that|into|for)\b(?:\s+[A-Za-z]+){2,}/i;

function collectSeoText(content: ReturnType<typeof getToolSeoContent>) {
  return [
    content.seoTitle,
    content.metaDescription,
    content.whatIsHeading,
    ...content.whatIs,
    content.howToHeading,
    ...content.howToSteps,
    ...content.faqs.flatMap(faq => [faq.question, faq.answer]),
  ].join('\n');
}

describe('tool SEO content', () => {
  it('covers every catalog tool with FAQs and related links', () => {
    for (const tool of toolCatalog) {
      const content = getToolSeoContent(tool.path);
      expect(content.whatIs.length).toBeGreaterThan(0);
      expect(content.howToSteps).toHaveLength(3);
      expect(content.faqs.length).toBeGreaterThanOrEqual(3);
      expect(content.relatedPaths.length).toBeGreaterThan(0);
    }
  });

  it('covers every catalog tool with Simplified Chinese FAQs and related links', () => {
    for (const tool of toolCatalog) {
      const content = getToolSeoContent(`/zh${tool.path}`);
      expect(content.whatIs.length).toBeGreaterThan(0);
      expect(content.howToSteps).toHaveLength(3);
      expect(content.faqs.length).toBeGreaterThanOrEqual(3);
      expect(content.relatedPaths.length).toBeGreaterThan(0);
      expect(content.whatIsHeading).toMatch(/[\u4E00-\u9FFF]/);
    }
  });

  it('keeps core tool pages in the 300-500 word range', () => {
    const deepAiPaths = new Set([
      '/llm-json-fixer',
      '/llm-schema-generator',
      '/sse-stream-parser',
      '/mcp-config-validator',
    ]);
    const deepTopPaths = new Set([
      '/json-prettify',
      '/json-minify',
      '/jwt-parser',
      '/base64-string-converter',
      '/crontab-generator',
      '/regex-tester',
      '/uuid-generator',
      '/date-converter',
      '/url-encoder',
      '/hash-text',
      '/text-diff',
      '/ipv4-subnet-calculator',
      '/yaml-to-json-converter',
      '/docker-run-to-docker-compose-converter',
      '/sql-prettify',
    ]);
    for (const path of coreToolPaths) {
      const words = countSeoWords(getToolSeoContent(path));
      if (deepAiPaths.has(path)) {
        expect(words, `${path} has ${words} words`).toBeGreaterThanOrEqual(800);
        expect(words, `${path} has ${words} words`).toBeLessThanOrEqual(1000);
        continue;
      }
      if (deepTopPaths.has(path)) {
        expect(words, `${path} has ${words} words`).toBeGreaterThanOrEqual(750);
        expect(words, `${path} has ${words} words`).toBeLessThanOrEqual(1000);
        expect(getToolSeoContent(path).faqs.length).toBeGreaterThanOrEqual(5);
        expect(getToolSeoContent(path).relatedPaths.length).toBeGreaterThanOrEqual(3);
        continue;
      }
      expect(words, `${path} has ${words} words`).toBeGreaterThanOrEqual(300);
      expect(words, `${path} has ${words} words`).toBeLessThanOrEqual(560);
    }
  });

  it('keeps Chinese core tool pages substantial', () => {
    expect(Object.keys(zhCoreToolSeo).sort()).toEqual([...coreToolPaths].sort());
    for (const path of coreToolPaths) {
      const chars = countSeoChars(getToolSeoContent(`/zh${path}`));
      expect(chars, `${path} has ${chars} Chinese characters`).toBeGreaterThanOrEqual(400);
    }
  });

  it('keeps deep Chinese top-tool guides substantial with FAQs', () => {
    const deepTopPaths = [
      '/json-prettify',
      '/json-minify',
      '/jwt-parser',
      '/base64-string-converter',
      '/crontab-generator',
      '/regex-tester',
      '/uuid-generator',
      '/date-converter',
      '/url-encoder',
      '/hash-text',
      '/text-diff',
      '/ipv4-subnet-calculator',
      '/yaml-to-json-converter',
      '/docker-run-to-docker-compose-converter',
      '/sql-prettify',
    ];
    for (const path of deepTopPaths) {
      const content = getToolSeoContent(`/zh${path}`);
      const chars = countSeoChars(content);
      expect(chars, `${path} has ${chars} Chinese characters`).toBeGreaterThanOrEqual(1200);
      expect(content.faqs.length).toBeGreaterThanOrEqual(5);
      expect(content.relatedPaths.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('uses Simplified Chinese titles and descriptions in every /zh/ SEO template', () => {
    for (const tool of toolCatalog) {
      const copy = getZhToolCopy(tool.path);
      expect(copy.name, tool.path).toMatch(/[\u4E00-\u9FFF]/);
      expect(copy.description, tool.path).toMatch(/[\u4E00-\u9FFF]/);

      const content = getToolSeoContent(`/zh${tool.path}`);
      const text = collectSeoText(content);
      expect(content.seoTitle, tool.path).toMatch(/[\u4E00-\u9FFF]/);
      expect(content.metaDescription, tool.path).toMatch(/[\u4E00-\u9FFF]/);
      expect(text, tool.path).not.toContain(tool.description);
      expect(text, tool.path).not.toContain(`${tool.name}是什么`);
      expect(text, tool.path).not.toMatch(englishSentence);
    }
  });

  it('keeps English tool SEO free of Chinese copy', () => {
    for (const tool of toolCatalog) {
      const text = collectSeoText(getToolSeoContent(tool.path));
      expect(text, tool.path).not.toMatch(/[\u4E00-\u9FFF]/);
    }
  });

  it('localizes the /zh/ text-diff and safelink fallback templates', () => {
    const textDiff = collectSeoText(getToolSeoContent('/zh/text-diff'));
    const safelink = collectSeoText(getToolSeoContent('/zh/safelink-decoder'));

    expect(textDiff).toContain('文本对比');
    expect(textDiff).toContain('比较两段文本并查看差异');
    expect(textDiff).not.toContain('Text diff');
    expect(textDiff).not.toContain('Compare two texts and see the differences between them.');

    expect(safelink).toContain('Outlook SafeLinks 解码器');
    expect(safelink).toContain('解码 Outlook SafeLinks 链接，还原被改写前的原始地址。');
    expect(safelink).not.toContain('Outlook Safelink decoder');
    expect(safelink).not.toContain('Decode Outlook SafeLink links.');
  });
});
