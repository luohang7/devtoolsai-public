import { describe, expect, it } from 'vitest';
import {
  compressPrompt,
  defaultVariableValues,
  extractVariables,
  renderTemplate,
} from './prompt-template-editor.service';

describe('prompt-template-editor service', () => {
  it('extracts unique variables in order', () => {
    expect(extractVariables('Hello {{name}}, review {{ topic }} for {{name}}.')).toEqual(['name', 'topic']);
    expect(extractVariables('No placeholders')).toEqual([]);
  });

  it('renders known variables and leaves unknown ones intact', () => {
    expect(renderTemplate('Hi {{name}} from {{city}}', { name: 'Ada' })).toBe('Hi Ada from {{city}}');
  });

  it('compresses whitespace, blank lines, and markdown bullets', () => {
    const result = compressPrompt('Hello   world  \n\n\n* item\n+ other\n', {
      collapseWhitespace: true,
      trimTrailingSpaces: true,
      collapseBlankLines: true,
      normalizeMarkdown: true,
      trimFillerPhrases: false,
    });
    expect(result.compressed).toContain('Hello world');
    expect(result.compressed).toContain('- item');
    expect(result.compressed).not.toContain('\n\n\n');
    expect(result.charactersSaved).toBeGreaterThan(0);
  });

  it('collapses repeated spaces after text while preserving leading indentation', () => {
    const result = compressPrompt('function parseIds(input) {\n  return   input;\n}', {
      collapseWhitespace: true,
      trimTrailingSpaces: true,
      collapseBlankLines: false,
      normalizeMarkdown: false,
      trimFillerPhrases: false,
    });
    expect(result.compressed).toBe('function parseIds(input) {\n  return input;\n}');
    expect(result.compressed).toContain('\n  return input;');
  });

  it('optionally trims filler phrases', () => {
    const result = compressPrompt('Please kindly summarize this.', {
      collapseWhitespace: true,
      trimTrailingSpaces: true,
      collapseBlankLines: true,
      normalizeMarkdown: false,
      trimFillerPhrases: true,
    });
    expect(result.compressed.toLowerCase()).not.toContain('please');
    expect(result.tokensSaved).toBeGreaterThanOrEqual(0);
  });

  it('preserves previous variable values when the template changes', () => {
    expect(defaultVariableValues(['name', 'role'], { name: 'Ada' })).toEqual({ name: 'Ada', role: '' });
  });
});
