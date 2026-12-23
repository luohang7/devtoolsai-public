import { execFileSync } from 'node:child_process';

const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:8080').replace(/\/$/, '');

const pages = [
  { path: '/', tool: false },
  { path: '/about', tool: false },
  { path: '/privacy-policy', tool: false },
  { path: '/terms', tool: false },
  { path: '/contact', tool: false },
  { path: '/jwt-parser', tool: true },
  { path: '/json-prettify', tool: true },
  { path: '/regex-tester', tool: true },
];

function fail(message) {
  throw new Error(message);
}

function grab(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1] : '';
}

function jsonLdTypes(html) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const types = [];
  for (const block of blocks) {
    const data = JSON.parse(block[1]);
    const graph = Array.isArray(data['@graph']) ? data['@graph'] : [data];
    for (const node of graph) {
      if (node && node['@type']) {
        types.push(node['@type']);
      }
    }
  }
  return { count: blocks.length, types };
}

async function fetchManual(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`, { redirect: 'manual' });
  const body = await response.text();
  return { response, body };
}

async function checkPage(page) {
  const { response, body } = await fetchManual(page.path);
  if (response.status !== 200) {
    fail(`${page.path} returned ${response.status}, expected 200 with no redirect`);
  }
  const title = grab(body, /<title>(.*?)<\/title>/);
  const description = grab(body, /<meta name="description" content="(.*?)"/);
  const canonical = grab(body, /<link rel="canonical" href="(.*?)"/);
  const expectedCanonical = page.path === '/' ? 'https://devtoolsai.dev/' : `https://devtoolsai.dev${page.path}`;
  if (!title) {
    fail(`${page.path} is missing <title>`);
  }
  if (page.path === '/' && !title.includes('Fast, Private Developer')) {
    fail(`homepage title is truncated: ${title}`);
  }
  if (!description) {
    fail(`${page.path} is missing meta description`);
  }
  if (canonical !== expectedCanonical) {
    fail(`${page.path} canonical is ${canonical}, expected ${expectedCanonical}`);
  }
  if (/DevKitAI|devkitai\.dev|it-tools\.tech/.test(body)) {
    fail(`${page.path} still contains a leftover brand or upstream host`);
  }
  if (/adsbygoogle|googlesyndication/.test(body)) {
    fail(`${page.path} includes an ad script while ads should be off`);
  }
  const jsonLd = jsonLdTypes(body);
  if (jsonLd.count !== 1) {
    fail(`${page.path} has ${jsonLd.count} JSON-LD blocks, expected 1`);
  }
  if (page.tool) {
    if (!jsonLd.types.includes('WebApplication') || !jsonLd.types.includes('FAQPage')) {
      fail(`${page.path} JSON-LD types are ${jsonLd.types.join(', ')}, expected WebApplication and FAQPage`);
    }
  }
  const requiredHeaders = [
    'x-content-type-options',
    'x-frame-options',
    'referrer-policy',
    'permissions-policy',
  ];
  for (const header of requiredHeaders) {
    if (!response.headers.get(header)) {
      fail(`${page.path} is missing ${header}`);
    }
  }
  return { path: page.path, status: response.status, title, canonical, jsonLd: jsonLd.types };
}

async function main() {
  const results = [];
  const titles = new Set();
  for (const page of pages) {
    const result = await checkPage(page);
    if (titles.has(result.title)) {
      fail(`Duplicate title on ${page.path}: ${result.title}`);
    }
    titles.add(result.title);
    results.push(result);
  }

  const sitemap = await fetchManual('/sitemap.xml');
  if (sitemap.response.status !== 200) {
    fail(`/sitemap.xml returned ${sitemap.response.status}`);
  }
  if (!sitemap.body.includes('https://devtoolsai.dev/jwt-parser')) {
    fail('sitemap.xml is missing https://devtoolsai.dev/jwt-parser');
  }
  if (sitemap.body.includes('devtoolsai.dev/jwt-parser/')) {
    fail('sitemap.xml uses a trailing slash URL');
  }

  const robots = await fetchManual('/robots.txt');
  if (robots.response.status !== 200) {
    fail(`/robots.txt returned ${robots.response.status}`);
  }
  if (!robots.body.includes('Sitemap: https://devtoolsai.dev/sitemap.xml')) {
    fail(`robots.txt is unexpected: ${robots.body}`);
  }

  const missing = await fetchManual('/this-route-does-not-exist');
  if (missing.response.status !== 404) {
    fail(`unknown path returned ${missing.response.status}, expected 404`);
  }
  if (!missing.body.includes('404 Not Found')) {
    fail('unknown path did not serve the prerendered 404 page');
  }

  const gzipHeaders = execFileSync('curl', ['-sI', '-H', 'Accept-Encoding: gzip', `${baseUrl}/`], { encoding: 'utf8' });
  if (!/^content-encoding:\s*gzip$/im.test(gzipHeaders)) {
    fail(`gzip is not enabled:\n${gzipHeaders}`);
  }

  console.log(JSON.stringify({
    baseUrl,
    pages: results,
    sitemapStatus: sitemap.response.status,
    robotsStatus: robots.response.status,
    missingStatus: missing.response.status,
    gzip: 'gzip',
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
