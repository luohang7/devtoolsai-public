<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import { NGlobalStyle, NMessageProvider, NNotificationProvider, darkTheme, dateZhCN, zhCN } from 'naive-ui';
import { darkThemeOverrides, lightThemeOverrides } from './themes';
import { layouts } from './layouts';
import { useStyleStore } from './stores/style.store';
import { localeFromPath } from './i18n/locale';
import { setI18nLocale } from './plugins/i18n.plugin';

const route = useRoute();
const layout = computed(() => route?.meta?.layout ?? layouts.base);
const styleStore = useStyleStore();

const theme = computed(() => (styleStore.isDarkTheme ? darkTheme : null));
const themeOverrides = computed(() => (styleStore.isDarkTheme ? darkThemeOverrides : lightThemeOverrides));
const naiveLocale = computed(() => (localeFromPath(route.path) === 'zh' ? zhCN : null));
const naiveDateLocale = computed(() => (localeFromPath(route.path) === 'zh' ? dateZhCN : null));

watch(
  () => route.path,
  (path) => {
    setI18nLocale(localeFromPath(path));
  },
  { immediate: true },
);

if (typeof window !== 'undefined' && window.localStorage) {
  window.localStorage.removeItem('locale');
}

onMounted(() => {
  document.documentElement.setAttribute('data-app-ready', 'true');
});
</script>

<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides" :locale="naiveLocale" :date-locale="naiveDateLocale">
    <NGlobalStyle />
    <NMessageProvider placement="bottom">
      <NNotificationProvider placement="bottom-right">
        <component :is="layout">
          <RouterView />
        </component>
      </NNotificationProvider>
    </NMessageProvider>
  </n-config-provider>
</template>

<style>
body {
  min-height: 100%;
  margin: 0;
  padding: 0;
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
}

* {
  box-sizing: border-box;
}

.tool-content,
.tool-layout {
  min-width: 0;
  max-width: 100%;
}
</style>
