<script setup lang="ts">
import { switchLocalePath } from '@/i18n/locale';
import { useLocalePath } from '@/composable/localePath';

const route = useRoute();
const router = useRouter();
const { locale } = useLocalePath();
const { t } = useI18n();

const nextPath = computed(() => switchLocalePath(route.path));
const label = computed(() => (locale.value === 'zh' ? 'EN' : '中文'));
const ariaLabel = computed(() => t('home.nav.switchLanguage'));

function switchLanguage() {
  router.push(nextPath.value);
}
</script>

<template>
  <c-tooltip :tooltip="ariaLabel" position="bottom">
    <c-button
      variant="text"
      class="language-switcher"
      data-test-id="language-switcher"
      :aria-label="ariaLabel"
      @click="switchLanguage"
    >
      <span class="language-switcher__current">{{ locale === 'zh' ? '中文' : 'EN' }}</span>
      <span class="language-switcher__sep">/</span>
      <span class="language-switcher__next">{{ label }}</span>
    </c-button>
  </c-tooltip>
</template>

<style scoped lang="less">
.language-switcher {
  min-width: 72px;
  padding: 0 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.language-switcher__sep {
  margin: 0 4px;
  opacity: 0.45;
}

.language-switcher__next {
  opacity: 0.7;
}
</style>
