export const AI_LLM_TOOL_PATHS = [
  '/llm-token-counter',
  '/prompt-template-editor',
  '/llm-json-fixer',
  '/llm-schema-generator',
  '/sse-stream-parser',
  '/mcp-config-validator',
] as const;

export const TOP_DEVELOPER_TOOL_PATHS = [
  '/json-prettify',
  '/jwt-parser',
  '/base64-string-converter',
  '/crontab-generator',
  '/regex-tester',
  '/uuid-generator',
  '/date-converter',
  '/curl-to-code',
  '/json-to-types',
  '/url-encoder',
  '/hash-text',
  '/text-diff',
] as const;

export const MORE_UTILITY_TOOL_PATHS = [
  '/roman-numeral-converter',
  '/text-to-nato-alphabet',
  '/temperature-converter',
  '/eta-calculator',
  '/iban-validator-and-parser',
  '/camera-recorder',
  '/emoji-picker',
  '/safelink-decoder',
  '/numeronym-generator',
  '/bip39-generator',
  '/benchmark-builder',
  '/phone-parser-and-formatter',
  '/lorem-ipsum-generator',
  '/ascii-text-drawer',
  '/wifi-qrcode-generator',
  '/slugify-string',
  '/percentage-calculator',
  '/math-evaluator',
  '/chronometer',
  '/device-information',
] as const;

export const MORE_UTILITIES_CATEGORY = 'More Utilities';

export function isMoreUtilitiesCategory(category: string): boolean {
  const normalized = category.trim().toLowerCase();
  return normalized === 'more utilities' || category === '更多实用小工具';
}
