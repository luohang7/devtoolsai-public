import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { createI18n } from 'vue-i18n';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function load(locale) {
  return YAML.parse(fs.readFileSync(path.join(root, 'locales', `${locale}.yml`), 'utf8'));
}

function flatten(value, prefix = '', out = {}) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
    return out;
  }
  out[prefix] = value;
  return out;
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    }
    else if (entry.name.endsWith('.vue') && !entry.name.includes('.demo.') && !full.includes(`${path.sep}demo${path.sep}`)) {
      files.push(full);
    }
  }
  return files;
}

const en = flatten(load('en'));
const zh = flatten(load('zh'));
const enKeys = Object.keys(en).sort();
const zhKeys = Object.keys(zh).sort();

const missingInZh = enKeys.filter(key => !(key in zh));
const missingInEn = zhKeys.filter(key => !(key in en));

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en: load('en'), zh: load('zh') },
  missingWarn: false,
  fallbackWarn: false,
});

const compileErrors = [];
for (const locale of ['en', 'zh']) {
  i18n.global.locale.value = locale;
  for (const key of Object.keys(locale === 'en' ? en : zh)) {
    try {
      const value = i18n.global.t(key);
      if (typeof value !== 'string') {
        compileErrors.push(`${locale}:${key} did not resolve to a string`);
      }
    }
    catch (error) {
      compileErrors.push(`${locale}:${key} ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

const vueFiles = [
  ...walk(path.join(root, 'src/tools')),
  ...walk(path.join(root, 'src/components')),
  ...walk(path.join(root, 'src/ui')),
  ...walk(path.join(root, 'src/layouts')),
  ...walk(path.join(root, 'src/pages')),
];

const usedKeys = new Set();
const keyPattern = /(?:\$t|[^.\w]t|tt)\(\s*['"`]([a-zA-Z0-9_.:-]+)['"`]/g;
for (const file of vueFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(keyPattern)) {
    usedKeys.add(match[1]);
  }
}

const missingUsedKeys = [...usedKeys].filter(key => !(key in en) || !(key in zh)).sort();

const leftover = [];
const leftoverNeedles = [
  'Load sample prompt',
  'Sort keys',
  'JWT to decode',
  'Copy to clipboard',
  'Copied!',
  'Paste your raw JSON here',
  'Sample object',
  'Prompt template',
];

for (const file of vueFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const needle of leftoverNeedles) {
    if (source.includes(`>${needle}`) || source.includes(`"${needle}"`) || source.includes(`'${needle}'`) || source.includes(`label="${needle}`)) {
      leftover.push(`${path.relative(root, file)} still hardcodes "${needle}"`);
    }
  }
}

let failed = false;
function report(ok, message) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${message}`);
  if (!ok) {
    failed = true;
  }
}

report(missingInZh.length === 0, missingInZh.length === 0 ? 'every English key exists in zh' : `missing zh keys: ${missingInZh.slice(0, 20).join(', ')}`);
report(missingInEn.length === 0, missingInEn.length === 0 ? 'every Chinese key exists in en' : `missing en keys: ${missingInEn.slice(0, 20).join(', ')}`);
report(compileErrors.length === 0, compileErrors.length === 0 ? 'vue-i18n compiled every locale message' : compileErrors.slice(0, 10).join(' | '));
report(leftover.length === 0, leftover.length === 0 ? 'no leftover hardcoded flagship English labels in Vue files' : leftover.join(' | '));
report(missingUsedKeys.length === 0, missingUsedKeys.length === 0 ? 'every referenced i18n key exists in en and zh' : `missing referenced keys: ${missingUsedKeys.slice(0, 20).join(', ')}`);

if (failed) {
  process.exit(1);
}
