import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/seo/tools.catalog.json'), 'utf8'));
const siteUrl = 'https://devtoolsai.dev';

const bannedBundleStrings = [
  '关于 IT-Tools',
  'Über IT-Tools',
  'Sobre IT-Tools',
  'buyMeACoffee',
];

const unusedLocaleNeedles = [
  'locale-selector',
  'Deutsch',
  'Español',
  'Français',
  'Tiếng Việt',
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`PASS: ${message}`);
}

function read(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(fullPath, files);
    }
    else if (entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

function htmlPathFor(pathname) {
  if (pathname === '/') {
    return path.join(dist, 'index.html');
  }
  return path.join(dist, pathname.replace(/^\//, ''), 'index.html');
}

function englishUrl(pathname) {
  return pathname === '/' ? `${siteUrl}/` : `${siteUrl}${pathname}`;
}

function chineseUrl(pathname) {
  return pathname === '/' ? `${siteUrl}/zh/` : `${siteUrl}/zh${pathname}`;
}

function assertHreflang(html, pathname, label) {
  const en = englishUrl(pathname);
  const zh = chineseUrl(pathname);
  const checks = [
    [`rel="alternate" hreflang="en" href="${en}"`, `hreflang="en" href="${en}"`],
    [`rel="alternate" hreflang="zh-Hans" href="${zh}"`, `hreflang="zh-Hans" href="${zh}"`],
    [`rel="alternate" hreflang="x-default" href="${en}"`, `hreflang="x-default" href="${en}"`],
  ];

  for (const variants of checks) {
    if (!variants.some(needle => html.includes(needle))) {
      fail(`${label} is missing ${variants[0]}`);
    }
  }
}

function assertEnglishPage(filePath, label, pathname) {
  if (!fs.existsSync(filePath)) {
    fail(`${label} is missing at ${path.relative(root, filePath)}`);
    return;
  }

  const html = read(filePath);
  if (!html.includes('<html lang="en"')) {
    fail(`${label} is missing <html lang="en"`);
  }
  else {
    pass(`${label} has <html lang="en"`);
  }

  if (!html.includes('property="og:locale" content="en_US"') && !html.includes('property="og:locale" content=\'en_US\'')) {
    fail(`${label} is missing property="og:locale" content="en_US"`);
  }
  else {
    pass(`${label} has property="og:locale" content="en_US"`);
  }

  if (!html.includes('property="og:locale:alternate" content="zh_CN"') && !html.includes('content="zh_CN"')) {
    fail(`${label} is missing og:locale:alternate zh_CN`);
  }

  if (!html.includes(`rel="canonical" href="${englishUrl(pathname)}"`)) {
    fail(`${label} is missing self-referencing canonical ${englishUrl(pathname)}`);
  }

  if (!html.includes('"inLanguage":"en"') && !html.includes('"inLanguage": "en"')) {
    fail(`${label} is missing "inLanguage":"en"`);
  }
  else {
    pass(`${label} has "inLanguage":"en"`);
  }

  assertHreflang(html, pathname, label);

  if (!html.includes('data-test-id="language-switcher"') && !html.includes('language-switcher')) {
    fail(`${label} is missing the EN/ZH language switcher`);
  }

  for (const needle of unusedLocaleNeedles) {
    if (html.includes(needle)) {
      fail(`${label} still contains unused locale markup ${JSON.stringify(needle)}`);
    }
  }
}

function assertChinesePage(filePath, label, pathname) {
  if (!fs.existsSync(filePath)) {
    fail(`${label} is missing at ${path.relative(root, filePath)}`);
    return;
  }

  const html = read(filePath);
  if (!html.includes('<html lang="zh-CN"')) {
    fail(`${label} is missing <html lang="zh-CN"`);
  }
  else {
    pass(`${label} has <html lang="zh-CN"`);
  }

  if (!html.includes('property="og:locale" content="zh_CN"') && !html.includes('property="og:locale" content=\'zh_CN\'')) {
    fail(`${label} is missing property="og:locale" content="zh_CN"`);
  }
  else {
    pass(`${label} has property="og:locale" content="zh_CN"`);
  }

  if (!html.includes(`rel="canonical" href="${chineseUrl(pathname)}"`)) {
    fail(`${label} is missing self-referencing canonical ${chineseUrl(pathname)}`);
  }

  if (!html.includes('"inLanguage":"zh-CN"') && !html.includes('"inLanguage": "zh-CN"')) {
    fail(`${label} is missing "inLanguage":"zh-CN"`);
  }
  else {
    pass(`${label} has "inLanguage":"zh-CN"`);
  }

  assertHreflang(html, pathname, label);

  if (!html.includes('data-test-id="language-switcher"') && !html.includes('language-switcher')) {
    fail(`${label} is missing the EN/ZH language switcher`);
  }
}

if (!fs.existsSync(dist)) {
  fail('dist/ is missing. Run pnpm build first.');
  process.exit(1);
}

const jsDir = path.join(dist, 'assets');
const jsFiles = fs.existsSync(jsDir)
  ? fs.readdirSync(jsDir).filter(name => name.endsWith('.js')).map(name => path.join(jsDir, name))
  : [];

if (jsFiles.length === 0) {
  fail('No dist/assets/*.js files found.');
}
else {
  pass(`Found ${jsFiles.length} JS bundles in dist/assets`);
}

for (const needle of bannedBundleStrings) {
  const hits = jsFiles.filter(filePath => read(filePath).includes(needle));
  if (hits.length > 0) {
    fail(`Bundle still contains ${JSON.stringify(needle)} in ${hits.map(filePath => path.relative(root, filePath)).join(', ')}`);
  }
  else {
    pass(`Zero occurrences of ${JSON.stringify(needle)} in dist/assets/*.js`);
  }
}

assertEnglishPage(path.join(dist, 'index.html'), 'dist/index.html', '/');
assertEnglishPage(path.join(dist, 'jwt-parser', 'index.html'), 'dist/jwt-parser/index.html', '/jwt-parser');
assertChinesePage(path.join(dist, 'zh', 'index.html'), 'dist/zh/index.html', '/');
assertChinesePage(path.join(dist, 'zh', 'jwt-parser', 'index.html'), 'dist/zh/jwt-parser/index.html', '/jwt-parser');

const sitemapPath = path.join(dist, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  fail('dist/sitemap.xml is missing');
}
else {
  const sitemap = read(sitemapPath);
  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  if (locs.length !== 202) {
    fail(`Expected 202 sitemap URLs, found ${locs.length}`);
  }
  else {
    pass('Sitemap contains 202 URLs');
  }

  if (sitemap.includes('/c-lib')) {
    fail('Sitemap still contains /c-lib');
  }
  else {
    pass('Sitemap does not contain /c-lib');
  }

  if (!sitemap.includes('hreflang="zh-Hans"') || !sitemap.includes('hreflang="en"') || !sitemap.includes('hreflang="x-default"')) {
    fail('Sitemap is missing hreflang annotations');
  }
  else {
    pass('Sitemap includes hreflang annotations');
  }
}

const expectedPaths = ['/', '/about', '/privacy-policy', '/terms', '/contact', ...catalog.tools.map(tool => tool.path)];
for (const pathname of expectedPaths) {
  const englishHtml = htmlPathFor(pathname);
  const chineseHtml = htmlPathFor(pathname === '/' ? '/zh/' : `/zh${pathname}`);
  if (!fs.existsSync(englishHtml)) {
    fail(`Missing prerendered English page for ${pathname}`);
  }
  if (!fs.existsSync(chineseHtml)) {
    fail(`Missing prerendered Chinese page for ${pathname}`);
  }
}
pass(`All ${expectedPaths.length} English routes and ${expectedPaths.length} Chinese routes have prerendered HTML`);

if (fs.existsSync(path.join(dist, 'c-lib')) || fs.existsSync(path.join(dist, 'c-lib', 'index.html'))) {
  fail('/c-lib was prerendered');
}
else {
  pass('/c-lib is not prerendered');
}

const notFoundPath = path.join(dist, '404.html');
if (!fs.existsSync(notFoundPath)) {
  fail('dist/404.html is missing');
}
else {
  pass('dist/404.html exists');
}

const aboutHtml = read(path.join(dist, 'about', 'index.html'));
const homeHtml = read(path.join(dist, 'index.html'));
const zhAboutHtml = read(path.join(dist, 'zh', 'about', 'index.html'));
const zhHomeHtml = read(path.join(dist, 'zh', 'index.html'));

if (!aboutHtml.includes('Corentin Thomasset') || !zhAboutHtml.includes('Corentin Thomasset')) {
  fail('/about or /zh/about is missing GPL attribution to Corentin Thomasset');
}
else {
  pass('/about and /zh/about keep Corentin Thomasset attribution');
}

if (!homeHtml.includes('Corentin Thomasset') || !zhHomeHtml.includes('Corentin Thomasset')) {
  fail('Homepage footer is missing Corentin Thomasset attribution');
}
else {
  pass('English and Chinese homepage footers keep Corentin Thomasset attribution');
}

if (!aboutHtml.includes('GPL-3.0') || !homeHtml.includes('GPL-3.0') || !zhAboutHtml.includes('GPL-3.0') || !zhHomeHtml.includes('GPL-3.0')) {
  fail('GPL-3.0 attribution is missing from English or Chinese about/home pages');
}
else {
  pass('GPL-3.0 attribution remains on English and Chinese about/home pages');
}

if (!zhHomeHtml.includes('AI 与大模型工具') && !zhHomeHtml.includes('最新工具') && !zhHomeHtml.includes('全部工具')) {
  fail('/zh/ does not appear to render Simplified Chinese UI chrome');
}
else {
  pass('/zh/ renders Simplified Chinese UI chrome');
}

const htmlFiles = walkHtml(dist);
const unusedLocaleHits = htmlFiles.filter((filePath) => {
  const html = read(filePath);
  return unusedLocaleNeedles.some(needle => html.includes(needle));
});
if (unusedLocaleHits.length > 0) {
  fail(`Unused locale markup found in ${unusedLocaleHits.map(filePath => path.relative(root, filePath)).join(', ')}`);
}
else {
  pass(`Zero unused locale markup across ${htmlFiles.length} HTML files`);
}

if (process.env.VITE_GA_MEASUREMENT_ID) {
  const missingGa = htmlFiles.filter(filePath => !read(filePath).includes('googletagmanager.com/gtag/js'));
  if (missingGa.length > 0) {
    fail(`GA snippet missing from ${missingGa.length} prerendered HTML files`);
  }
  else {
    pass('GA snippet is present on prerendered HTML files');
  }
}

if (process.exitCode) {
  console.error('Bilingual SEO verification failed.');
  process.exit(process.exitCode);
}

console.log('Bilingual SEO verification passed.');
