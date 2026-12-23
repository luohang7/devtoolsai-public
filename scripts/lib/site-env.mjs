import fs from 'node:fs';
import path from 'node:path';

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return {};
  }
  const values = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }
    const index = trimmed.indexOf('=');
    if (index === -1) {
      continue;
    }
    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith('\'') && value.endsWith('\''))) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }
  return values;
}

export function loadSiteEnv(root = process.cwd()) {
  const fileEnv = {
    ...parseEnvFile(path.join(root, '.env')),
    ...parseEnvFile(path.join(root, '.env.production')),
    ...parseEnvFile(path.join(root, '.env.local')),
  };

  const read = (name, fallback) => {
    const value = process.env[name] ?? fileEnv[name] ?? fallback;
    return String(value).trim() || fallback;
  };

  return {
    siteName: read('VITE_SITE_NAME', 'DevToolsAI'),
    siteUrl: read('VITE_SITE_URL', 'https://devtoolsai.dev').replace(/\/$/, ''),
    tagline: read('VITE_SITE_TAGLINE', 'Fast, Private Developer & AI Utility Tools'),
    contactEmail: read('VITE_CONTACT_EMAIL', 'hello@devtoolsai.dev'),
  };
}
