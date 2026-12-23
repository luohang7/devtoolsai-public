import { getRelatedTools } from './catalog';
import { coreToolSeo } from './core-content';
import { buildDefaultToolSeo } from './default-content';
import { zhCoreToolSeo } from './zh-core-content';
import { buildDefaultToolSeoZh } from './zh-default-content';
import { getZhToolCopy } from './zh-tool-copy';
import type { ToolSeoContent } from './types';
import { localeFromPath, stripLocalePrefix } from '@/i18n/locale';

export function getToolSeoContent(pathname: string): ToolSeoContent {
  const locale = localeFromPath(pathname);
  const canonicalPath = stripLocalePrefix(pathname);
  const zhCopy = locale === 'zh' ? getZhToolCopy(canonicalPath) : {};
  const content = locale === 'zh'
    ? (zhCoreToolSeo[canonicalPath] ?? buildDefaultToolSeoZh(canonicalPath, zhCopy.name, zhCopy.description))
    : (coreToolSeo[canonicalPath] ?? buildDefaultToolSeo(canonicalPath));
  const relatedPaths = getRelatedTools(canonicalPath, content.relatedPaths).map(tool => tool.path);
  return {
    ...content,
    relatedPaths,
  };
}

export function countSeoWords(content: ToolSeoContent): number {
  const text = [
    content.seoTitle,
    content.metaDescription,
    ...content.whatIs,
    ...content.howToSteps,
    ...content.faqs.flatMap(faq => [faq.question, faq.answer]),
  ].join(' ');
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function countSeoChars(content: ToolSeoContent): number {
  return [
    content.seoTitle,
    content.metaDescription,
    content.whatIsHeading,
    ...content.whatIs,
    content.howToHeading,
    ...content.howToSteps,
    ...content.faqs.flatMap(faq => [faq.question, faq.answer]),
  ].join('').replace(/\s+/g, '').length;
}

export const coreToolPaths = Object.keys(coreToolSeo);
