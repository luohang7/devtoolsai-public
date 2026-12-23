import type { CompressOptions, CompressionResult, PromptStats } from './prompt-template-editor.models';

const VARIABLE_RE = /\{\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*\}\}/g;

const FILLER_PATTERNS: Array<[RegExp, string]> = [
  [/\bplease\s+/gi, ''],
  [/\bkindly\s+/gi, ''],
  [/\bi would like you to\s+/gi, ''],
  [/\bcould you please\s+/gi, ''],
  [/\bi want you to\s+/gi, ''],
  [/\bmake sure to\s+/gi, ''],
  [/\bit is important that you\s+/gi, ''],
  [/\bas an ai language model,?\s*/gi, ''],
];

export function extractVariables(template: string): string[] {
  const found: string[] = [];
  const seen = new Set<string>();

  for (const match of template.matchAll(VARIABLE_RE)) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      found.push(name);
    }
  }

  return found;
}

export function renderTemplate(template: string, values: Record<string, string>): string {
  return template.replace(VARIABLE_RE, (_match, name: string) => {
    return Object.prototype.hasOwnProperty.call(values, name) ? values[name] : `{{${name}}}`;
  });
}

export function estimateTokens(text: string): number {
  if (text === '') {
    return 0;
  }

  const pieces = text.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|[^\sA-Za-z0-9]/g) ?? [];
  let tokens = 0;
  for (const piece of pieces) {
    tokens += /^[A-Za-z0-9]/.test(piece) ? Math.max(1, Math.ceil(piece.length / 4)) : 1;
  }
  return tokens;
}

export function getPromptStats(text: string): PromptStats {
  return {
    characters: text.length,
    tokens: estimateTokens(text),
  };
}

export function compressPrompt(text: string, options: CompressOptions): CompressionResult {
  let compressed = text;

  if (options.trimFillerPhrases) {
    for (const [pattern, replacement] of FILLER_PATTERNS) {
      compressed = compressed.replace(pattern, replacement);
    }
  }

  if (options.normalizeMarkdown) {
    compressed = compressed
      .replace(/^[ \t]*[*+][ \t]+/gm, '- ')
      .replace(/[ \t]+$/gm, line => line)
      .replace(/^#{1,6}[ \t]*/gm, heading => `${heading.trim()} `);
  }

  if (options.trimTrailingSpaces) {
    compressed = compressed.replace(/[ \t]+$/gm, '');
  }

  if (options.collapseWhitespace) {
    compressed = compressed.replace(/(?<=\S)[^\S\n]{2,}/g, ' ');
  }

  if (options.collapseBlankLines) {
    compressed = compressed.replace(/\n{3,}/g, '\n\n');
  }

  compressed = compressed.replace(/[ \t]+\n/g, '\n').trim();

  const before = getPromptStats(text);
  const after = getPromptStats(compressed);

  return {
    compressed,
    before,
    after,
    charactersSaved: Math.max(0, before.characters - after.characters),
    tokensSaved: Math.max(0, before.tokens - after.tokens),
  };
}

export function defaultVariableValues(variables: string[], previous: Record<string, string> = {}): Record<string, string> {
  const next: Record<string, string> = {};
  for (const variable of variables) {
    next[variable] = previous[variable] ?? '';
  }
  return next;
}
