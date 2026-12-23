import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const toolsDir = path.join(root, 'src/tools');
const enYml = fs.readFileSync(path.join(root, 'locales/en.yml'), 'utf8');

function readYamlToolField(i18nKey, field) {
  const block = enYml.match(new RegExp(`(?:^|\\n)  ${i18nKey}:\\n([\\s\\S]*?)(?=\\n  [a-z0-9-]+:|$)`));
  if (!block) {
    return '';
  }
  const match = block[1].match(new RegExp(`${field}:\\s*(?:['"]([\\s\\S]*?)['"]|(.+))`));
  return (match?.[1] ?? match?.[2] ?? '').trim();
}

function parseIndexTs() {
  const src = fs.readFileSync(path.join(toolsDir, 'index.ts'), 'utf8');
  const aliasToDir = {};
  for (const match of src.matchAll(/import \{ tool as (\w+) \} from '\.\/([^']+)'/g)) {
    aliasToDir[match[1]] = match[2];
  }

  const categories = [];
  const categoryRegex = /\{\s*name:\s*'([^']+)',\s*components:\s*\[([\s\S]*?)\]/g;
  for (const match of src.matchAll(categoryRegex)) {
    const aliases = match[2].split(',').map(item => item.trim()).filter(Boolean);
    categories.push({
      name: match[1],
      dirs: aliases.map(alias => aliasToDir[alias]).filter(Boolean),
    });
  }
  return categories;
}

const categories = parseIndexTs();
const dirToCategory = {};
for (const category of categories) {
  for (const dir of category.dirs) {
    dirToCategory[dir] = category.name;
  }
}

const tools = [];
for (const dir of fs.readdirSync(toolsDir)) {
  const indexPath = path.join(toolsDir, dir, 'index.ts');
  if (!fs.existsSync(indexPath)) {
    continue;
  }
  const src = fs.readFileSync(indexPath, 'utf8');
  const routePath = src.match(/path:\s*['"]([^'"]+)['"]/)?.[1];
  if (!routePath) {
    continue;
  }
  const i18nKey = routePath.replace(/^\//, '');
  const keywordsMatch = src.match(/keywords:\s*\[([\s\S]*?)\]/);
  const keywords = keywordsMatch
    ? [...keywordsMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(item => item[1])
    : [];
  const redirectMatch = src.match(/redirectFrom:\s*\[([\s\S]*?)\]/);
  const redirectFrom = redirectMatch
    ? [...redirectMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(item => item[1])
    : [];
  const inlineName = src.match(/name:\s*['"]([^'"]+)['"]/)?.[1];
  const inlineDescription = src.match(/description:\s*['"]([^'"]+)['"]/)?.[1];

  tools.push({
    dir,
    path: routePath,
    i18nKey,
    name: readYamlToolField(i18nKey, 'title') || inlineName || i18nKey,
    description: readYamlToolField(i18nKey, 'description') || inlineDescription || '',
    keywords,
    category: dirToCategory[dir] ?? 'Development',
    redirectFrom,
  });
}

tools.sort((a, b) => a.path.localeCompare(b.path));

const outPath = path.join(root, 'src/seo/tools.catalog.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${JSON.stringify({ tools }, null, 2)}\n`);
console.log(`Wrote ${tools.length} tools to ${path.relative(root, outPath)}`);
