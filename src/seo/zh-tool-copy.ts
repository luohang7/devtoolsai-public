import { parse } from 'yaml';
import zhSource from '../../locales/zh.yml?raw';

interface ZhToolCopy {
  title?: string
  description?: string
}

interface ZhLocaleFile {
  tools?: Record<string, ZhToolCopy | Record<string, string>>
}

const zhLocale = parse(zhSource) as ZhLocaleFile;

export function getZhToolCopy(pathname: string): { name?: string; description?: string } {
  const key = pathname.replace(/^\//, '');
  const entry = zhLocale.tools?.[key];
  if (!entry || typeof entry !== 'object') {
    return {};
  }

  const title = 'title' in entry && typeof entry.title === 'string' ? entry.title : undefined;
  const description = 'description' in entry && typeof entry.description === 'string' ? entry.description : undefined;
  return { name: title, description };
}
