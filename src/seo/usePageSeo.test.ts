import { describe, expect, it } from 'vitest';
import { buildHreflangLinks, htmlLang, jsonLdLanguage, localeFromPath, ogLocale, selfCanonicalUrl } from '@/i18n/locale';

describe('page SEO language metadata', () => {
  const siteUrl = 'https://devtoolsai.dev';

  it('uses English metadata on unprefixed routes', () => {
    expect(localeFromPath('/jwt-parser')).toBe('en');
    expect(htmlLang('en')).toBe('en');
    expect(ogLocale('en')).toBe('en_US');
    expect(jsonLdLanguage('en')).toBe('en');
    expect(selfCanonicalUrl(siteUrl, '/jwt-parser')).toBe('https://devtoolsai.dev/jwt-parser');
    expect(buildHreflangLinks(siteUrl, '/jwt-parser').map(link => link.hreflang)).toEqual(['en', 'zh-Hans', 'x-default']);
  });

  it('uses Simplified Chinese metadata on /zh routes', () => {
    expect(localeFromPath('/zh/jwt-parser')).toBe('zh');
    expect(htmlLang('zh')).toBe('zh-CN');
    expect(ogLocale('zh')).toBe('zh_CN');
    expect(jsonLdLanguage('zh')).toBe('zh-CN');
    expect(selfCanonicalUrl(siteUrl, '/zh/jwt-parser')).toBe('https://devtoolsai.dev/zh/jwt-parser');
    expect(selfCanonicalUrl(siteUrl, '/zh/')).toBe('https://devtoolsai.dev/zh/');
  });
});
