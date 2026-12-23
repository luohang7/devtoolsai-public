import { describe, expect, it } from 'vitest';
import {
  buildHreflangLinks,
  chineseUrl,
  englishUrl,
  equivalentLocalePath,
  localeFromPath,
  selfCanonicalUrl,
  stripLocalePrefix,
  switchLocalePath,
  withLocalePrefix,
} from './locale';

describe('locale path helpers', () => {
  it('detects Chinese routes from the /zh prefix', () => {
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/jwt-parser')).toBe('en');
    expect(localeFromPath('/zh')).toBe('zh');
    expect(localeFromPath('/zh/')).toBe('zh');
    expect(localeFromPath('/zh/jwt-parser')).toBe('zh');
    expect(localeFromPath('/zh-not-a-locale')).toBe('en');
  });

  it('strips the Chinese prefix back to the English canonical path', () => {
    expect(stripLocalePrefix('/zh')).toBe('/');
    expect(stripLocalePrefix('/zh/')).toBe('/');
    expect(stripLocalePrefix('/zh/llm-token-counter')).toBe('/llm-token-counter');
    expect(stripLocalePrefix('/about')).toBe('/about');
  });

  it('keeps internal links inside the active language prefix', () => {
    expect(withLocalePrefix('/jwt-parser', 'en')).toBe('/jwt-parser');
    expect(withLocalePrefix('/jwt-parser', 'zh')).toBe('/zh/jwt-parser');
    expect(withLocalePrefix('/', 'zh')).toBe('/zh/');
    expect(withLocalePrefix('/zh/about', 'en')).toBe('/about');
    expect(equivalentLocalePath('/llm-token-counter', 'zh')).toBe('/zh/llm-token-counter');
    expect(switchLocalePath('/zh/llm-token-counter')).toBe('/llm-token-counter');
    expect(switchLocalePath('/')).toBe('/zh/');
  });
});

describe('hreflang generation', () => {
  const siteUrl = 'https://devtoolsai.dev';

  it('builds reciprocal English and Chinese URLs', () => {
    expect(englishUrl(siteUrl, '/')).toBe('https://devtoolsai.dev/');
    expect(chineseUrl(siteUrl, '/')).toBe('https://devtoolsai.dev/zh/');
    expect(englishUrl(siteUrl, '/zh/jwt-parser')).toBe('https://devtoolsai.dev/jwt-parser');
    expect(chineseUrl(siteUrl, '/jwt-parser')).toBe('https://devtoolsai.dev/zh/jwt-parser');
    expect(selfCanonicalUrl(siteUrl, '/zh/about')).toBe('https://devtoolsai.dev/zh/about');
    expect(selfCanonicalUrl(siteUrl, '/about')).toBe('https://devtoolsai.dev/about');
  });

  it('emits en, zh-Hans, and x-default alternates', () => {
    expect(buildHreflangLinks(siteUrl, '/zh/jwt-parser')).toEqual([
      { rel: 'alternate', hreflang: 'en', href: 'https://devtoolsai.dev/jwt-parser' },
      { rel: 'alternate', hreflang: 'zh-Hans', href: 'https://devtoolsai.dev/zh/jwt-parser' },
      { rel: 'alternate', hreflang: 'x-default', href: 'https://devtoolsai.dev/jwt-parser' },
    ]);
  });
});
