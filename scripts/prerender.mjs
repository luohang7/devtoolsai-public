import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/seo/tools.catalog.json'), 'utf8'));
const englishRoutes = ['/', '/about', '/privacy-policy', '/terms', '/contact', '/404', ...catalog.tools.map(tool => tool.path)];
const chineseRoutes = englishRoutes.map(route => (route === '/' ? '/zh/' : `/zh${route}`));
const routes = [...englishRoutes, ...chineseRoutes];
const port = Number(process.env.PRERENDER_PORT || 4179);
const staticPages = new Set(['/', '/about', '/privacy-policy', '/terms', '/contact', '/404', '/zh/', '/zh/about', '/zh/privacy-policy', '/zh/terms', '/zh/contact', '/zh/404']);

function contentType(filePath) {
  if (filePath.endsWith('.html')) {
    return 'text/html; charset=utf-8';
  }
  if (filePath.endsWith('.js')) {
    return 'text/javascript; charset=utf-8';
  }
  if (filePath.endsWith('.css')) {
    return 'text/css; charset=utf-8';
  }
  if (filePath.endsWith('.svg')) {
    return 'image/svg+xml';
  }
  if (filePath.endsWith('.json')) {
    return 'application/json';
  }
  if (filePath.endsWith('.png')) {
    return 'image/png';
  }
  if (filePath.endsWith('.ico')) {
    return 'image/x-icon';
  }
  if (filePath.endsWith('.woff2')) {
    return 'font/woff2';
  }
  return 'application/octet-stream';
}

function startStaticServer() {
  const spaShell = fs.readFileSync(path.join(dist, '_spa.html'));

  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const assetPath = path.join(dist, urlPath);

    if (urlPath !== '/' && fs.existsSync(assetPath) && fs.statSync(assetPath).isFile() && !assetPath.endsWith('.html')) {
      res.writeHead(200, { 'Content-Type': contentType(assetPath) });
      fs.createReadStream(assetPath).pipe(res);
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(spaShell);
  });

  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

function outputPathFor(route) {
  if (route === '/') {
    return path.join(dist, 'index.html');
  }
  return path.join(dist, route.replace(/^\//, ''), 'index.html');
}

function expectedLang(route) {
  return route === '/zh' || route.startsWith('/zh/') ? 'zh-CN' : 'en';
}

async function prerenderRoute(page, route) {
  const url = `http://127.0.0.1:${port}${route}`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('html[data-app-ready="true"]', { timeout: 30000 });
  await page.waitForSelector('h1', { timeout: 30000 });
  if (!staticPages.has(route)) {
    await page.waitForSelector('[data-seo-section]', { timeout: 30000 });
  }
  await page.waitForFunction(({ expectedPath, lang }) => {
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
    const title = document.title || '';
    const htmlLang = document.documentElement.getAttribute('lang') || '';
    if (!title || htmlLang !== lang) {
      return false;
    }
    if (expectedPath === '/') {
      return canonical.endsWith('/');
    }
    if (expectedPath === '/zh/') {
      return canonical.endsWith('/zh/');
    }
    return canonical.endsWith(expectedPath);
  }, { expectedPath: route, lang: expectedLang(route) });
  const html = await page.content();
  const outFile = outputPathFor(route);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
}

async function main() {
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    throw new Error('dist/index.html is missing. Run vite build first.');
  }

  fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '_spa.html'));
  const server = await startStaticServer();
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const context = await browser.newContext({
      serviceWorkers: 'block',
      viewport: { width: 1280, height: 800 },
    });
    const concurrency = Number(process.env.PRERENDER_CONCURRENCY || 8);
    let index = 0;

    async function worker() {
      const page = await context.newPage();
      while (index < routes.length) {
        const current = routes[index];
        index += 1;
        process.stdout.write(`Prerender ${current}\n`);
        await prerenderRoute(page, current);
      }
      await page.close();
    }

    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    fs.copyFileSync(path.join(dist, '404', 'index.html'), path.join(dist, '404.html'));
    console.log(`Prerendered ${routes.length} routes`);
  }
  finally {
    await browser.close();
    server.close();
    fs.rmSync(path.join(dist, '_spa.html'), { force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
