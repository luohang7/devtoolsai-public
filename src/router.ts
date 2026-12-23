import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { layouts } from './layouts/index';
import HomePage from './pages/Home.page.vue';
import NotFound from './pages/404.page.vue';
import { tools } from './tools';
import { config } from './config';
import { routes as demoRoutes } from './ui/demo/demo.routes';
import { localeFromPath, withLocalePrefix } from './i18n/locale';
import { setI18nLocale } from './plugins/i18n.plugin';

const toolsRoutes = tools.map(({ path, name, component, ...config }) => ({
  path,
  name,
  component,
  meta: { isTool: true, layout: layouts.toolLayout, name, ...config },
}));
const toolsRedirectRoutes = tools
  .filter(({ redirectFrom }) => redirectFrom && redirectFrom.length > 0)
  .flatMap(
    ({ path, redirectFrom }) => redirectFrom?.map(redirectSource => ({ path: redirectSource, redirect: path })) ?? [],
  );

const englishRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('./pages/About.vue'),
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: () => import('./pages/PrivacyPolicy.vue'),
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('./pages/Terms.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('./pages/Contact.vue'),
  },
  ...toolsRoutes,
  ...toolsRedirectRoutes,
];

function localizeRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
  return routes.map((route) => {
    const localizedPath = withLocalePrefix(String(route.path), 'zh');
    const localized: RouteRecordRaw = {
      ...route,
      path: localizedPath,
      name: route.name ? `zh-${String(route.name)}` : undefined,
    };

    if (typeof route.redirect === 'string') {
      localized.redirect = withLocalePrefix(route.redirect, 'zh');
    }

    return localized;
  });
}

const router = createRouter({
  history: createWebHistory(config.app.baseUrl),
  routes: [
    ...englishRoutes,
    { path: '/zh', redirect: '/zh/' },
    ...localizeRoutes(englishRoutes),
    ...(import.meta.env.DEV ? demoRoutes : []),
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
});

router.beforeEach((to) => {
  if (to.path === '/zh') {
    return '/zh/';
  }

  setI18nLocale(localeFromPath(to.path));
  return true;
});

export default router;
