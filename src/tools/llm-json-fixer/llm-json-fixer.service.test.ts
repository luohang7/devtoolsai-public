import { describe, expect, it } from 'vitest';
import {
  SAMPLE_FENCED_JSON,
  SAMPLE_PYTHON_DICT,
  SAMPLE_TRUNCATED_JSON,
} from './llm-json-fixer.models';
import {
  autoCloseTruncatedJson,
  convertSingleQuotedStrings,
  extractJsonCandidate,
  quoteUnquotedKeys,
  removeTrailingCommas,
  repairLlmJson,
  replacePythonLiterals,
  stripComments,
} from './llm-json-fixer.service';

describe('llm-json-fixer service', () => {
  it('extracts JSON from markdown fences and surrounding prose', () => {
    const extracted = extractJsonCandidate(SAMPLE_FENCED_JSON);
    expect(extracted.extracted).toBe(true);
    expect(extracted.text.startsWith('{')).toBe(true);
    expect(extracted.text).toContain('"name": "Ada Lovelace"');
  });

  it('strips comments without touching URLs inside strings', () => {
    const result = stripComments('{ "site": "https://example.com/a", // note\n "ok": true /* c */ }');
    expect(result.changed).toBe(true);
    expect(result.text).toContain('https://example.com/a');
    expect(result.text).not.toContain('note');
    expect(result.text).not.toContain('/* c */');
  });

  it('converts single-quoted Python-style strings', () => {
    const result = convertSingleQuotedStrings('{\'name\': \'Ada\', "keep": "it\'s"}');
    expect(result.changed).toBe(true);
    expect(JSON.parse(result.text)).toEqual({ name: 'Ada', keep: 'it\'s' });
  });

  it('quotes unquoted object keys', () => {
    const result = quoteUnquotedKeys('{ name: "Ada", nested: { city: "London" } }');
    expect(result.changed).toBe(true);
    expect(JSON.parse(result.text)).toEqual({ name: 'Ada', nested: { city: 'London' } });
  });

  it('removes trailing commas', () => {
    const result = removeTrailingCommas('{ "a": [1, 2,], "b": 3, }');
    expect(result.changed).toBe(true);
    expect(JSON.parse(result.text)).toEqual({ a: [1, 2], b: 3 });
  });

  it('replaces Python literals outside strings', () => {
    const result = replacePythonLiterals('{ "ok": True, "no": False, "n": None, "label": "True" }');
    expect(JSON.parse(result.text)).toEqual({ ok: true, no: false, n: null, label: 'True' });
  });

  it('auto-closes truncated objects, arrays, and strings', () => {
    const result = autoCloseTruncatedJson('{ "items": [1, 2, "tail');
    expect(result.changed).toBe(true);
    expect(JSON.parse(result.text)).toEqual({ items: [1, 2, 'tail'] });
  });

  it('repairs the fenced sample end to end', () => {
    const result = repairLlmJson(SAMPLE_FENCED_JSON, { autoClose: true, indent: 2 });
    expect(result.ok).toBe(true);
    expect(result.parsed).toMatchObject({
      name: 'Ada Lovelace',
      skills: ['math', 'computing'],
      profile: { city: 'London', site: 'https://example.com/path' },
    });
    expect(result.log.map(entry => entry.code)).toEqual(expect.arrayContaining(['extract', 'comments', 'commas']));
  });

  it('repairs a Python dict sample', () => {
    const result = repairLlmJson(SAMPLE_PYTHON_DICT, { autoClose: false, indent: 2 });
    expect(result.ok).toBe(true);
    expect(result.parsed).toEqual({
      user: 'grace',
      active: true,
      score: null,
      tags: ['ai', 'ops'],
      meta: { retries: false },
    });
  });

  it('repairs truncated streaming JSON when auto-close is enabled', () => {
    const result = repairLlmJson(SAMPLE_TRUNCATED_JSON, { autoClose: true, indent: 'minify' });
    expect(result.ok).toBe(true);
    expect(result.output).toContain('Partial stream');
    expect(result.log.some(entry => entry.code === 'autoclose')).toBe(true);
  });

  it('reports line and column when the document is unrecoverable', () => {
    const result = repairLlmJson('{ "a": }', { autoClose: false, indent: 2 });
    expect(result.ok).toBe(false);
    expect(result.error?.line).toBeGreaterThan(0);
    expect(result.error?.column).toBeGreaterThan(0);
  });
});
