<script setup lang="ts">
import { IconInfoCircle, IconMail, IconMoon, IconSun } from '@tabler/icons-vue';
import { useStyleStore } from '@/stores/style.store';
import { useLocalePath } from '@/composable/localePath';

const styleStore = useStyleStore();
const { isDarkTheme } = toRefs(styleStore);
const { localizePath } = useLocalePath();
const { t } = useI18n();
</script>

<template>
  <c-tooltip :tooltip="$t('home.nav.about')" position="bottom">
    <c-button circle variant="text" :to="localizePath('/about')" :aria-label="$t('home.nav.aboutLabel')">
      <n-icon size="25" :component="IconInfoCircle" />
    </c-button>
  </c-tooltip>
  <c-tooltip :tooltip="t('home.nav.contact')" position="bottom">
    <c-button circle variant="text" :to="localizePath('/contact')" :aria-label="t('home.nav.contact')">
      <n-icon size="25" :component="IconMail" />
    </c-button>
  </c-tooltip>
  <c-tooltip :tooltip="isDarkTheme ? $t('home.nav.lightMode') : $t('home.nav.darkMode')" position="bottom">
    <c-button circle variant="text" :aria-label="$t('home.nav.mode')" @click="() => styleStore.toggleDark()">
      <n-icon v-if="isDarkTheme" size="25" :component="IconSun" />
      <n-icon v-else size="25" :component="IconMoon" />
    </c-button>
  </c-tooltip>
</template>

<style lang="less" scoped>
.n-button {
  &:not(:last-child) {
    margin-right: 5px;
  }
}
</style>
