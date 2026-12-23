function readEnv(name: keyof ImportMetaEnv | string, fallback = ''): string {
  const value = (import.meta.env as Record<string, string | undefined>)[name];
  if (typeof value !== 'string') {
    return fallback;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function readBooleanEnv(name: string, fallback = false): boolean {
  const value = (import.meta.env as Record<string, string | undefined>)[name];
  if (typeof value !== 'string' || value.trim() === '') {
    return fallback;
  }
  return value.trim().toLowerCase() === 'true';
}

export const siteConfig = {
  name: readEnv('VITE_SITE_NAME', 'DevToolsAI'),
  url: readEnv('VITE_SITE_URL', 'https://devtoolsai.dev').replace(/\/$/, ''),
  tagline: readEnv('VITE_SITE_TAGLINE', 'Fast, Private Developer & AI Utility Tools'),
  contactEmail: readEnv('VITE_CONTACT_EMAIL', 'hello@devtoolsai.dev'),
  gaMeasurementId: readEnv('VITE_GA_MEASUREMENT_ID'),
  umamiScriptUrl: readEnv('VITE_UMAMI_SCRIPT_URL'),
  umamiWebsiteId: readEnv('VITE_UMAMI_WEBSITE_ID'),
  gscVerification: readEnv('VITE_GSC_VERIFICATION'),
  enableAds: readBooleanEnv('VITE_ENABLE_ADS', false),
  adsenseClientId: readEnv('VITE_ADSENSE_CLIENT_ID'),
};

export function absoluteUrl(pathname = '/'): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (normalized === '/') {
    return `${siteConfig.url}/`;
  }
  return `${siteConfig.url}${normalized}`;
}

export function pageTitle(title?: string): string {
  if (!title) {
    return `${siteConfig.name} — ${siteConfig.tagline}`;
  }
  return `${title} | ${siteConfig.name}`;
}
