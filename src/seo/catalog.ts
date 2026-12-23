import catalog from './tools.catalog.json';
import type { ToolCatalogItem } from './types';
import { stripLocalePrefix } from '@/i18n/locale';

export const toolCatalog = catalog.tools as ToolCatalogItem[];

export function getToolByPath(pathname: string): ToolCatalogItem | undefined {
  const canonical = stripLocalePrefix(pathname);
  return toolCatalog.find(tool => tool.path === canonical);
}

export function getRelatedTools(pathname: string, preferredPaths: string[] = [], limit = 5): ToolCatalogItem[] {
  const canonical = stripLocalePrefix(pathname);
  const current = getToolByPath(canonical);
  const preferred = preferredPaths
    .map(path => getToolByPath(path))
    .filter((tool): tool is ToolCatalogItem => tool !== undefined && tool.path !== canonical);

  const sameCategory = toolCatalog.filter(tool =>
    tool.path !== canonical
    && tool.category === current?.category
    && !preferred.some(item => item.path === tool.path),
  );

  return [...preferred, ...sameCategory].slice(0, limit);
}
