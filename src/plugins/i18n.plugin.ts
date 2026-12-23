import messages from '@intlify/unplugin-vue-i18n/messages';
import { get } from '@vueuse/core';
import type { Plugin } from 'vue';
import { createI18n } from 'vue-i18n';
import { localeFromPath } from '@/i18n/locale';

const initialLocale = typeof window === 'undefined'
  ? 'en'
  : localeFromPath(window.location.pathname);

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages,
});

export function setI18nLocale(locale: 'en' | 'zh') {
  i18n.global.locale.value = locale;
}

export const i18nPlugin: Plugin = {
  install: (app) => {
    app.use(i18n);
  },
};

export const translate = function (localeKey: string) {
  const hasKey = i18n.global.te(localeKey, get(i18n.global.locale));
  return hasKey ? i18n.global.t(localeKey) : localeKey;
};

export { i18n };
