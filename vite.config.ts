import { resolve } from 'node:path';
import { URL, fileURLToPath } from 'node:url';

import VueI18n from '@intlify/unplugin-vue-i18n/vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import Unocss from 'unocss/vite';
import AutoImport from 'unplugin-auto-import/vite';
import IconsResolver from 'unplugin-icons/resolver';
import Icons from 'unplugin-icons/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
import Components from 'unplugin-vue-components/vite';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import markdown from 'vite-plugin-vue-markdown';
import svgLoader from 'vite-svg-loader';
import { configDefaults } from 'vitest/config';

const baseUrl = process.env.BASE_URL ?? '/';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function htmlEnvPlugin(env: Record<string, string>) {
  const siteName = env.VITE_SITE_NAME?.trim() || 'DevToolsAI';
  const siteUrl = (env.VITE_SITE_URL?.trim() || 'https://devtoolsai.dev').replace(/\/$/, '');
  const tagline = env.VITE_SITE_TAGLINE?.trim() || 'Fast, Private Developer & AI Utility Tools';
  const description = `${siteName} is a free collection of private, browser-based developer and AI utility tools. ${tagline}.`;
  const title = `${siteName} — ${tagline}`;

  return {
    name: 'devtoolsai-html-env',
    transformIndexHtml(html: string) {
      const extras: string[] = [];
      const gsc = env.VITE_GSC_VERIFICATION?.trim();
      const ga = env.VITE_GA_MEASUREMENT_ID?.trim();
      const umamiUrl = env.VITE_UMAMI_SCRIPT_URL?.trim();
      const umamiId = env.VITE_UMAMI_WEBSITE_ID?.trim();
      const adsEnabled = env.VITE_ENABLE_ADS?.trim().toLowerCase() === 'true';
      const adsense = env.VITE_ADSENSE_CLIENT_ID?.trim();

      if (gsc) {
        extras.push(`<meta name="google-site-verification" content="${escapeHtml(gsc)}" />`);
      }
      if (ga) {
        extras.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(ga)}"></script>`);
        extras.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(ga)}');</script>`);
      }
      if (umamiUrl && umamiId) {
        extras.push(`<script defer src="${escapeHtml(umamiUrl)}" data-website-id="${escapeHtml(umamiId)}"></script>`);
      }
      if (adsEnabled && adsense) {
        extras.push(`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(adsense)}" crossorigin="anonymous"></script>`);
      }

      return html
        .replaceAll('__SITE_NAME__', escapeHtml(siteName))
        .replaceAll('__SITE_URL__', escapeHtml(siteUrl))
        .replaceAll('__SITE_TAGLINE__', escapeHtml(tagline))
        .replaceAll('__SITE_TITLE__', escapeHtml(title))
        .replaceAll('__SITE_DESCRIPTION__', escapeHtml(description))
        .replace('</head>', `${extras.join('\n    ')}\n  </head>`);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteName = env.VITE_SITE_NAME?.trim() || 'DevToolsAI';
  const tagline = env.VITE_SITE_TAGLINE?.trim() || 'Fast, Private Developer & AI Utility Tools';

  return {
    plugins: [
      VueI18n({
        runtimeOnly: true,
        jitCompilation: true,
        compositionOnly: true,
        fullInstall: true,
        strictMessage: false,
        include: [
          resolve(__dirname, 'locales/en.yml'),
          resolve(__dirname, 'locales/zh.yml'),
        ],
      }),
      AutoImport({
        imports: [
          'vue',
          'vue-router',
          '@vueuse/core',
          'vue-i18n',
          {
            'naive-ui': ['useDialog', 'useMessage', 'useNotification', 'useLoadingBar'],
          },
        ],
        vueTemplate: true,
        eslintrc: {
          enabled: true,
        },
      }),
      Icons({ compiler: 'vue3' }),
      vue({
        include: [/\.vue$/, /\.md$/],
      }),
      vueJsx(),
      markdown(),
      svgLoader(),
      htmlEnvPlugin(env),
      VitePWA({
        registerType: 'autoUpdate',
        strategies: 'generateSW',
        selfDestroying: true,
        manifest: {
          name: siteName,
          description: tagline,
          display: 'standalone',
          lang: 'en',
          start_url: `${baseUrl}?utm_source=pwa&utm_medium=pwa`,
          orientation: 'any',
          theme_color: '#2563eb',
          background_color: '#f8fafc',
          icons: [
            {
              src: '/favicon.svg',
              type: 'image/svg+xml',
              sizes: 'any',
            },
            {
              src: '/favicon-32x32.png',
              type: 'image/png',
              sizes: '32x32',
            },
            {
              src: '/android-chrome-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: '/android-chrome-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable',
            },
          ],
        },
      }),
      Components({
        dirs: ['src/'],
        extensions: ['vue', 'md'],
        include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
        resolvers: [NaiveUiResolver(), IconsResolver({ prefix: 'icon' })],
      }),
      Unocss(),
    ],
    base: baseUrl,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      'import.meta.env.PACKAGE_VERSION': JSON.stringify(process.env.npm_package_version),
    },
    test: {
      exclude: [...configDefaults.exclude, '**/*.e2e.spec.ts'],
    },
    build: {
      target: 'esnext',
    },
  };
});
