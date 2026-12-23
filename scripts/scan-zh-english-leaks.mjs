import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/seo/tools.catalog.json'), 'utf8'));
const zhLocale = YAML.parse(fs.readFileSync(path.join(root, 'locales/zh.yml'), 'utf8'));

const allowedEnglishPhrases = [
  'DevToolsAI',
  'Google Ads',
  'Google Sheets',
  'Product Hunt',
  'Open Graph',
  'Data URI',
  'Unicode Sets',
  'Header/Payload',
  'TypeScript',
  'JavaScript',
  'SafeLinks',
  'SafeLink',
  'IT Tools',
  'GPL-3.0',
  'Basic Auth',
  'User-Agent',
  'Lorem Ipsum',
  'Docker Run',
  'Docker Compose',
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`PASS: ${message}`);
}

function htmlPathFor(pathname) {
  if (pathname === '/') {
    return path.join(dist, 'index.html');
  }
  return path.join(dist, pathname.replace(/^\//, ''), 'index.html');
}

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, '\'')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripAllowedEnglish(text) {
  let next = text;
  for (const phrase of allowedEnglishPhrases) {
    next = next.replaceAll(phrase, ' ');
  }
  return next;
}

if (!fs.existsSync(dist)) {
  fail('dist/ is missing. Run pnpm build first.');
  process.exit(1);
}

const zhPages = ['/zh/', '/zh/about', '/zh/privacy-policy', '/zh/terms', '/zh/contact', '/zh/404', ...catalog.tools.map(tool => `/zh${tool.path}`)];
const englishPages = ['/', '/about', '/privacy-policy', '/terms', '/contact', '/404', ...catalog.tools.map(tool => tool.path)];

if (zhPages.length !== 102) {
  fail(`Expected 102 Chinese prerender paths including /zh/404, found ${zhPages.length}`);
}

const englishDescriptions = catalog.tools.map(tool => tool.description).filter(Boolean);
const englishNames = catalog.tools.map(tool => tool.name).filter(name => /[A-Za-z]{4,}/.test(name) && !/[\u4E00-\u9FFF]/.test(name));

for (const pathname of zhPages) {
  const filePath = htmlPathFor(pathname);
  if (!fs.existsSync(filePath)) {
    fail(`Missing prerendered Chinese page ${pathname}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf8');
  const text = visibleText(html);

  for (const description of englishDescriptions) {
    if (html.includes(description) || text.includes(description)) {
      fail(`${pathname} still contains untranslated English description: ${description}`);
    }
  }

  for (const tool of catalog.tools) {
    const name = tool.name;
    const zhTitle = zhLocale.tools?.[tool.i18nKey]?.title ?? '';
    if (!/[A-Za-z]{4,}/.test(name) || /[\u4E00-\u9FFF]/.test(name) || zhTitle.includes(name)) {
      continue;
    }
    if (text.includes(`${name}是什么`) || text.includes(`如何使用${name}`) || text.includes(`${name}可以免费使用吗`)) {
      fail(`${pathname} interpolates untranslated English tool name "${name}" into a Chinese template`);
    }
  }

  if (text.includes('original text') || text.includes('modified text')) {
    fail(`${pathname} still contains English diff editor defaults`);
  }
  if (text.includes('Invalid SafeLinks URL provided') || text.includes('Error: Invalid SafeLinks')) {
    fail(`${pathname} still contains the English SafeLinks error`);
  }
  if (text.includes('Welcome to this html wysiwyg editor')) {
    fail(`${pathname} still contains the English HTML editor default`);
  }

  const stripped = stripAllowedEnglish(text);
  const englishSentence = stripped.match(/\b(?:What is|How to|Compare two|Decode Outlook|Free Online|runs privately)\b[^.]{0,80}/);
  if (englishSentence) {
    fail(`${pathname} still contains an English sentence fragment: ${englishSentence[0]}`);
  }
}

const textDiffHtml = fs.readFileSync(htmlPathFor('/zh/text-diff'), 'utf8');
if (!visibleText(textDiffHtml).includes('原始文本') || !visibleText(textDiffHtml).includes('修改后文本')) {
  fail('/zh/text-diff is missing localized diff editor defaults');
}
else {
  pass('/zh/text-diff renders 原始文本 and 修改后文本');
}

const safelinkHtml = fs.readFileSync(htmlPathFor('/zh/safelink-decoder'), 'utf8');
if (!visibleText(safelinkHtml).includes('错误：提供的 SafeLinks 链接无效')) {
  fail('/zh/safelink-decoder is missing the localized SafeLinks error');
}
else {
  pass('/zh/safelink-decoder renders the localized SafeLinks error');
}

for (const tool of catalog.tools) {
  const copy = zhLocale.tools?.[tool.i18nKey];
  const html = fs.readFileSync(htmlPathFor(`/zh${tool.path}`), 'utf8');
  const text = visibleText(html);
  if (!copy?.title || !text.includes(copy.title)) {
    fail(`/zh${tool.path} is missing the Simplified Chinese title ${copy?.title ?? '(missing)'}`);
  }
  const decodedHtml = html
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"');
  if (copy?.description && !decodedHtml.includes(copy.description) && !text.includes(copy.description.replace(/。$/, ''))) {
    fail(`/zh${tool.path} is missing the Simplified Chinese description`);
  }
}

for (const pathname of englishPages) {
  const filePath = htmlPathFor(pathname);
  if (!fs.existsSync(filePath)) {
    fail(`Missing prerendered English page ${pathname}`);
    continue;
  }
  const text = visibleText(fs.readFileSync(filePath, 'utf8')).replaceAll('中文', ' ');
  if (/[\u4E00-\u9FFF]/.test(text)) {
    const sample = text.match(/[\u4E00-\u9FFF]{2,}/)?.[0];
    fail(`${pathname} leaked Chinese text: ${sample}`);
  }
}

if (process.exitCode) {
  console.error('Chinese/English leak scan failed.');
  process.exit(process.exitCode);
}

pass(`Scanned ${zhPages.length} Chinese pages and ${englishPages.length} English pages`);
console.log('Chinese/English leak scan passed.');
