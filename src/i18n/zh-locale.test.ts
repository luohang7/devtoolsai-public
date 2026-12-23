import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { createI18n } from 'vue-i18n';
import catalog from '@/seo/tools.catalog.json';

const root = path.resolve(__dirname, '../..');
const zh = fs.readFileSync(path.join(root, 'locales/zh.yml'), 'utf8');
const en = fs.readFileSync(path.join(root, 'locales/en.yml'), 'utf8');
const zhLocale = parse(zh) as {
  tools: Record<string, { title?: string; description?: string; originalText?: string; modifiedText?: string; invalidUrl?: string; savings?: string }> & {
    categories?: Record<string, string>
  }
};
const enLocale = parse(en) as {
  tools: Record<string, { originalText?: string; modifiedText?: string; invalidUrl?: string; savings?: string }>
};

describe('Chinese localization files', () => {
  it('covers every catalog tool with a Simplified Chinese title and description', () => {
    for (const tool of catalog.tools) {
      expect(zh, tool.i18nKey).toContain(`  ${tool.i18nKey}:`);
      expect(zh).toMatch(new RegExp(`  ${tool.i18nKey}:\\n    title:`));
      expect(zh).toMatch(new RegExp(`  ${tool.i18nKey}:\\n    title:[\\s\\S]*?\\n    description:`));
      expect(zhLocale.tools[tool.i18nKey]?.title, tool.i18nKey).toMatch(/[\u4E00-\u9FFF]/);
      expect(zhLocale.tools[tool.i18nKey]?.description, tool.i18nKey).toMatch(/[\u4E00-\u9FFF]/);
    }
  });

  it('localizes leftover text-diff and safelink widget strings', () => {
    expect(zhLocale.tools['text-diff']?.originalText).toBe('原始文本');
    expect(zhLocale.tools['text-diff']?.modifiedText).toBe('修改后文本');
    expect(zhLocale.tools['safelink-decoder']?.invalidUrl).toBe('错误：提供的 SafeLinks 链接无效');
    expect(enLocale.tools['text-diff']?.originalText).toBe('original text');
    expect(enLocale.tools['text-diff']?.modifiedText).toBe('modified text');
    expect(enLocale.tools['safelink-decoder']?.invalidUrl).toBe('Error: Invalid SafeLinks URL provided');
  });

  it('does not reintroduce legacy brand or donation strings', () => {
    for (const source of [zh, en]) {
      expect(source).not.toContain('IT-Tools');
      expect(source).not.toContain('buyMeACoffee');
      expect(source).not.toContain('关于 IT-Tools');
    }
  });

  it('keeps only English and Simplified Chinese locale files', () => {
    const files = fs.readdirSync(path.join(root, 'locales')).filter(name => name.endsWith('.yml')).sort();
    expect(files).toEqual(['en.yml', 'zh.yml']);
  });

  it('translates the Web sidebar category and pluralizes prompt savings', () => {
    expect(zhLocale.tools.categories?.web).toBe('Web 开发');
    expect(enLocale.tools['prompt-template-editor']?.savings).toContain('Saved {charactersSaved} character and');
    expect(enLocale.tools['prompt-template-editor']?.savings).toContain('Saved {charactersSaved} characters and');

    const savings = enLocale.tools['prompt-template-editor']?.savings ?? '';
    const i18n = createI18n({
      legacy: false,
      locale: 'en',
      messages: {
        en: { savings },
      },
    });
    const named = {
      tokensSaved: 0,
      beforeChars: 10,
      afterChars: 9,
      beforeTokens: 2,
      afterTokens: 2,
    };
    expect(i18n.global.t('savings', { ...named, charactersSaved: 1 }, 1))
      .toContain('Saved 1 character and');
    expect(i18n.global.t('savings', { ...named, charactersSaved: 2 }, 2))
      .toContain('Saved 2 characters and');
  });
});
