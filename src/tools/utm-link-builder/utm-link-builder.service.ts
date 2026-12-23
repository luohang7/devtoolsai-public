import slugify from '@sindresorhus/slugify';
import type { BuiltUtmLink, UtmFields } from './utm-link-builder.models';

const UTM_KEYS: Array<keyof UtmFields> = ['source', 'medium', 'campaign', 'term', 'content'];

export function normalizeUtmValue(value: string, slugifyValues: boolean): string {
  const trimmed = value.trim();
  if (trimmed === '') {
    return '';
  }
  if (!slugifyValues) {
    return trimmed;
  }
  return slugify(trimmed, { lowercase: true });
}

export function validateBaseUrl(raw: string): { url: URL | null; error: string | null } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { url: null, error: 'Enter a URL.' };
  }

  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return { url: null, error: 'URL must start with http:// or https://.' };
    }
    return { url, error: null };
  }
  catch {
    return { url: null, error: 'Invalid URL.' };
  }
}

export function buildUtmUrl({
  baseUrl,
  fields,
  slugifyValues,
}: {
  baseUrl: string
  fields: UtmFields
  slugifyValues: boolean
}): BuiltUtmLink {
  const parsed = validateBaseUrl(baseUrl);
  if (!parsed.url) {
    return {
      baseUrl,
      campaign: fields.campaign,
      url: '',
      error: parsed.error,
    };
  }

  const url = parsed.url;
  for (const key of UTM_KEYS) {
    const value = normalizeUtmValue(fields[key], slugifyValues);
    const param = `utm_${key}`;
    if (value === '') {
      url.searchParams.delete(param);
    }
    else {
      url.searchParams.set(param, value);
    }
  }

  return {
    baseUrl,
    campaign: fields.campaign,
    url: url.toString(),
    error: null,
  };
}

export function parseUrlList(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);
}

export function buildBulkUtmLinks({
  baseUrls,
  campaigns,
  slugifyValues,
}: {
  baseUrls: string[]
  campaigns: UtmFields[]
  slugifyValues: boolean
}): BuiltUtmLink[] {
  const urls = baseUrls.length > 0 ? baseUrls : [''];
  const rows = campaigns.length > 0 ? campaigns : [{ source: '', medium: '', campaign: '', term: '', content: '' }];
  const results: BuiltUtmLink[] = [];

  for (const baseUrl of urls) {
    for (const fields of rows) {
      results.push(buildUtmUrl({ baseUrl, fields, slugifyValues }));
    }
  }

  return results;
}

export function linksToCsv(links: BuiltUtmLink[]): string {
  const header = 'base_url,utm_campaign,generated_url,error';
  const rows = links.map((link) => {
    return [link.baseUrl, link.campaign, link.url, link.error ?? '']
      .map(csvEscape)
      .join(',');
  });
  return [header, ...rows].join('\n');
}

export function successfulUrls(links: BuiltUtmLink[]): string[] {
  return links.filter(link => link.error === null && link.url !== '').map(link => link.url);
}

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
