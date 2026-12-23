export type AppLocale = 'en' | 'zh';

export const SUPPORTED_LOCALES: AppLocale[] = ['en', 'zh'];

export function isChinesePath(pathname: string): boolean {
  return pathname === '/zh' || pathname === '/zh/' || pathname.startsWith('/zh/');
}

export function localeFromPath(pathname: string): AppLocale {
  return isChinesePath(pathname) ? 'zh' : 'en';
}

export function htmlLang(locale: AppLocale): 'en' | 'zh-CN' {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

export function ogLocale(locale: AppLocale): 'en_US' | 'zh_CN' {
  return locale === 'zh' ? 'zh_CN' : 'en_US';
}

export function jsonLdLanguage(locale: AppLocale): 'en' | 'zh-CN' {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) {
    return '/';
  }

  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;

  if (normalized === '/zh' || normalized === '/zh/') {
    return '/';
  }

  if (normalized.startsWith('/zh/')) {
    const stripped = normalized.slice(3);
    return stripped.length > 0 ? stripped : '/';
  }

  return normalized;
}

export function withLocalePrefix(pathname: string, locale: AppLocale): string {
  const canonical = stripLocalePrefix(pathname);

  if (locale === 'en') {
    return canonical;
  }

  if (canonical === '/') {
    return '/zh/';
  }

  return `/zh${canonical}`;
}

export function equivalentLocalePath(pathname: string, targetLocale: AppLocale): string {
  return withLocalePrefix(pathname, targetLocale);
}

export function switchLocalePath(pathname: string): string {
  const current = localeFromPath(pathname);
  return equivalentLocalePath(pathname, current === 'zh' ? 'en' : 'zh');
}

export function canonicalPathFor(pathname: string): string {
  const locale = localeFromPath(pathname);
  const canonical = stripLocalePrefix(pathname);
  return withLocalePrefix(canonical, locale);
}

export interface HreflangLink {
  rel: 'alternate'
  hreflang: 'en' | 'zh-Hans' | 'x-default'
  href: string
}

export function englishUrl(siteUrl: string, pathname: string): string {
  const canonical = stripLocalePrefix(pathname);
  if (canonical === '/') {
    return `${siteUrl}/`;
  }
  return `${siteUrl}${canonical}`;
}

export function chineseUrl(siteUrl: string, pathname: string): string {
  const canonical = stripLocalePrefix(pathname);
  if (canonical === '/') {
    return `${siteUrl}/zh/`;
  }
  return `${siteUrl}/zh${canonical}`;
}

export function selfCanonicalUrl(siteUrl: string, pathname: string): string {
  return localeFromPath(pathname) === 'zh'
    ? chineseUrl(siteUrl, pathname)
    : englishUrl(siteUrl, pathname);
}

export function buildHreflangLinks(siteUrl: string, pathname: string): HreflangLink[] {
  const en = englishUrl(siteUrl, pathname);
  const zh = chineseUrl(siteUrl, pathname);

  return [
    { rel: 'alternate', hreflang: 'en', href: en },
    { rel: 'alternate', hreflang: 'zh-Hans', href: zh },
    { rel: 'alternate', hreflang: 'x-default', href: en },
  ];
}
