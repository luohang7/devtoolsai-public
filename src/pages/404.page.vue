<script setup lang="ts">
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath } from '@/i18n/locale';
import { useLocalePath } from '@/composable/localePath';

const route = useRoute();
const { t } = useI18n();
const { homePath } = useLocalePath();

usePageSeo(computed(() => ({
  title: t('404.notFound'),
  description: t('404.sorry'),
  path: localeFromPath(route.path) === 'zh' ? '/zh/404' : '/404',
})));
</script>

<template>
  <div mt-20 flex flex-col items-center>
    <span text-90px lh-1 op-50>
      <icon-mdi:kettle-steam-outline />
    </span>

    <h1 m-0 mt-3>
      {{ $t('404.notFound') }}
    </h1>
    <div mt-4 op-60>
      {{ $t('404.sorry') }}
    </div>
    <div mb-8 op-60>
      {{ $t('404.maybe') }}
    </div>

    <c-button :to="homePath">
      {{ $t('404.backHome') }}
    </c-button>
  </div>
</template>
