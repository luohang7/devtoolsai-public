import { localeFromPath, withLocalePrefix } from '@/i18n/locale';

export function useLocalePath() {
  const route = useRoute();
  const locale = computed(() => localeFromPath(route.path));

  function localizePath(pathname: string) {
    return withLocalePrefix(pathname, locale.value);
  }

  return {
    locale,
    localizePath,
    homePath: computed(() => localizePath('/')),
  };
}
