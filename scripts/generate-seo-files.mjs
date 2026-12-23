import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSiteEnv } from './lib/site-env.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { siteUrl } = loadSiteEnv(root);
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/seo/tools.catalog.json'), 'utf8'));

const staticPaths = ['/', '/about', '/privacy-policy', '/terms', '/contact'];
const toolPaths = catalog.tools.map(tool => tool.path);
const englishPaths = [...staticPaths, ...toolPaths];

function englishLoc(pathname) {
  return pathname === '/' ? `${siteUrl}/` : `${siteUrl}${pathname}`;
}

function chineseLoc(pathname) {
  return pathname === '/' ? `${siteUrl}/zh/` : `${siteUrl}/zh${pathname}`;
}

function urlEntry(loc, pathname, alternateEn, alternateZh) {
  const priority = pathname === '/' ? '1.0' : staticPaths.includes(pathname) ? '0.6' : '0.8';
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${alternateEn}" />
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${alternateZh}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${alternateEn}" />
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const urls = englishPaths.flatMap((pathname) => {
  const en = englishLoc(pathname);
  const zh = chineseLoc(pathname);
  return [
    urlEntry(en, pathname, en, zh),
    urlEntry(zh, pathname, en, zh),
  ];
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);
console.log(`Wrote sitemap.xml (${urls.length} URLs) and robots.txt for ${siteUrl}`);
