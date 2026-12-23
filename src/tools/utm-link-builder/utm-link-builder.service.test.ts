import { describe, expect, it } from 'vitest';
import {
  buildBulkUtmLinks,
  buildUtmUrl,
  linksToCsv,
  parseUrlList,
  successfulUrls,
  validateBaseUrl,
} from './utm-link-builder.service';

const fields = {
  source: 'News Letter',
  medium: 'Email',
  campaign: 'Weekly Digest',
  term: '',
  content: 'Header CTA',
};

describe('utm-link-builder service', () => {
  it('validates http(s) URLs', () => {
    expect(validateBaseUrl('https://example.com').error).toBeNull();
    expect(validateBaseUrl('ftp://example.com').error).toMatch(/http/);
    expect(validateBaseUrl('not a url').error).toMatch(/Invalid/);
  });

  it('preserves existing query params and hash fragments', () => {
    const result = buildUtmUrl({
      baseUrl: 'https://example.com/page?ref=docs#section',
      fields,
      slugifyValues: true,
    });
    expect(result.error).toBeNull();
    expect(result.url).toContain('ref=docs');
    expect(result.url).toContain('utm_source=news-letter');
    expect(result.url).toContain('#section');
  });

  it('can keep original UTM casing when slugify is off', () => {
    const result = buildUtmUrl({
      baseUrl: 'https://example.com',
      fields,
      slugifyValues: false,
    });
    expect(result.url).toContain('utm_source=News+Letter');
  });

  it('builds a cartesian product in bulk mode', () => {
    const links = buildBulkUtmLinks({
      baseUrls: parseUrlList('https://a.example\nhttps://b.example'),
      campaigns: [
        { source: 'google', medium: 'cpc', campaign: 'brand', term: '', content: '' },
        { source: 'reddit', medium: 'social', campaign: 'ama', term: '', content: '' },
      ],
      slugifyValues: true,
    });
    expect(links).toHaveLength(4);
    expect(successfulUrls(links)).toHaveLength(4);
  });

  it('exports CSV and records invalid rows', () => {
    const links = buildBulkUtmLinks({
      baseUrls: ['not-a-url'],
      campaigns: [fields],
      slugifyValues: true,
    });
    expect(links[0].error).toBeTruthy();
    expect(linksToCsv(links)).toContain('base_url,utm_campaign,generated_url,error');
  });
});
