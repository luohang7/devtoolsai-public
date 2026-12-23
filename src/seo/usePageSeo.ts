import { useHead } from '@vueuse/head';
import type { HeadObject } from '@vueuse/head';
import type { MaybeRefOrGetter } from 'vue';
import type { FaqItem } from './types';
import { pageTitle, siteConfig } from '@/config/site';
import {
  buildHreflangLinks,
  htmlLang,
  jsonLdLanguage,
  localeFromPath,
  ogLocale,
  selfCanonicalUrl,
} from '@/i18n/locale';

interface PageSeoInput {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  faqs?: FaqItem[]
  jsonLd?: Record<string, unknown>[]
  keywords?: string[]
}

export function usePageSeo(input: MaybeRefOrGetter<PageSeoInput>) {
  const head = computed<HeadObject>(() => {
    const page = toValue(input);
    const locale = localeFromPath(page.path);
    const canonical = selfCanonicalUrl(siteConfig.url, page.path);
    const title = pageTitle(page.title);
    const image = `${siteConfig.url}/banner.png`;
    const inLanguage = jsonLdLanguage(locale);
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        'name': siteConfig.name,
        'url': locale === 'zh' ? `${siteConfig.url}/zh/` : `${siteConfig.url}/`,
        'description': locale === 'zh'
          ? `${siteConfig.name} 是一套免费、注重隐私、在浏览器中运行的开发者与 AI 实用工具。`
          : siteConfig.tagline,
        'inLanguage': inLanguage,
      },
      ...(page.jsonLd ?? []).map(node => ({ ...node, inLanguage })),
    ];

    if (page.faqs && page.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        'inLanguage': inLanguage,
        'mainEntity': page.faqs.map((faq: FaqItem) => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer,
          },
        })),
      });
    }

    return {
      title,
      htmlAttrs: { lang: htmlLang(locale) },
      meta: [
        { name: 'description', content: page.description },
        { name: 'keywords', content: (page.keywords ?? []).join(', ') },
        { property: 'og:type', content: page.type ?? 'website' },
        { property: 'og:locale', content: ogLocale(locale) },
        { property: 'og:locale:alternate', content: locale === 'zh' ? 'en_US' : 'zh_CN' },
        { property: 'og:site_name', content: siteConfig.name },
        { property: 'og:title', content: title },
        { property: 'og:description', content: page.description },
        { property: 'og:url', content: canonical },
        { property: 'og:image', content: image },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: page.description },
        { name: 'twitter:image', content: image },
      ],
      link: [
        { rel: 'canonical', href: canonical },
        ...buildHreflangLinks(siteConfig.url, page.path),
      ],
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graph,
          }),
        },
      ],
    };
  });

  useHead(head);
}
