import { describe, expect, it } from 'vitest';
import { SAMPLE_CURL_GET, SAMPLE_CURL_POST } from './curl-to-code.models';
import { convertCurl, parseCurl, tokenizeCurl } from './curl-to-code.service';

describe('curl-to-code service', () => {
  it('tokenizes quoted arguments and continued lines', () => {
    expect(tokenizeCurl('curl -H \'Accept: application/json\' https://example.com')).toEqual([
      'curl',
      '-H',
      'Accept: application/json',
      'https://example.com',
    ]);
    expect(tokenizeCurl('curl \\\n  https://example.com')).toContain('https://example.com');
  });

  it('parses GET requests with headers and query params', () => {
    const parsed = parseCurl(SAMPLE_CURL_GET);
    expect(parsed.error).toBeNull();
    expect(parsed.parsed?.method).toBe('GET');
    expect(parsed.parsed?.url).toContain('limit=10');
    expect(parsed.parsed?.headers.Authorization).toBe('Bearer demo-token');
  });

  it('parses POST JSON bodies', () => {
    const parsed = parseCurl(SAMPLE_CURL_POST);
    expect(parsed.parsed?.method).toBe('POST');
    expect(parsed.parsed?.body).toContain('"sku":"A-1"');
  });

  it('supports -u auth, -G query data, and form fields', () => {
    const basic = parseCurl('curl -u alice:secret https://example.com/private');
    expect(basic.parsed?.headers.Authorization).toMatch(/^Basic /);

    const getData = parseCurl('curl -G https://example.com/search -d q=token');
    expect(getData.parsed?.method).toBe('GET');
    expect(getData.parsed?.url).toContain('q=token');
    expect(getData.parsed?.body).toBeNull();

    const form = parseCurl('curl -F name=devtools -F file=readme.txt https://example.com/upload');
    expect(form.parsed?.form).toEqual([
      { name: 'name', value: 'devtools' },
      { name: 'file', value: 'readme.txt' },
    ]);
  });

  it('renders fetch, axios, and python output', () => {
    const fetchCode = convertCurl(SAMPLE_CURL_POST, 'fetch');
    expect(fetchCode.output).toContain('await fetch');
    expect(fetchCode.output).toContain('JSON.stringify');

    const axiosCode = convertCurl(SAMPLE_CURL_POST, 'axios');
    expect(axiosCode.output).toContain('axios(');

    const pythonCode = convertCurl(SAMPLE_CURL_POST, 'python');
    expect(pythonCode.output).toContain('requests.post');
    expect(pythonCode.output).toContain('json=payload');
  });

  it('reports missing URLs and unclosed quotes', () => {
    expect(parseCurl('curl -H Accept:json').error).toMatch(/URL/);
    expect(parseCurl('curl \'https://example.com').error).toMatch(/Unclosed quote/);
    expect(convertCurl('', 'fetch')).toEqual({ output: '', error: null, parsed: null });
  });
});
