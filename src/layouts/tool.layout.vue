<script lang="ts" setup>
import { useRoute } from 'vue-router';

import BaseLayout from './base.layout.vue';
import FavoriteButton from '@/components/FavoriteButton.vue';
import AdSlot from '@/components/AdSlot.vue';
import ToolSeoSection from '@/components/ToolSeoSection.vue';
import type { Tool } from '@/tools/tools.types';
import { getToolSeoContent } from '@/seo/tool-seo';
import { usePageSeo } from '@/seo/usePageSeo';
import { siteConfig } from '@/config/site';
import { selfCanonicalUrl, stripLocalePrefix } from '@/i18n/locale';

const route = useRoute();
const { t } = useI18n();

const canonicalPath = computed(() => stripLocalePrefix(route.path));
const i18nKey = computed<string>(() => canonicalPath.value.replace(/^\//, ''));
const toolTitle = computed<string>(() => t(`tools.${i18nKey.value}.title`, String(route.meta.name)));
const toolDescription = computed<string>(() => t(`tools.${i18nKey.value}.description`, String(route.meta.description)));
const seo = computed(() => getToolSeoContent(route.path));

usePageSeo(computed(() => ({
  title: seo.value.seoTitle || toolTitle.value,
  description: seo.value.metaDescription || toolDescription.value,
  path: route.path,
  keywords: (route.meta.keywords ?? []) as string[],
  faqs: seo.value.faqs,
  jsonLd: [
    {
      '@type': 'WebApplication',
      'name': toolTitle.value,
      'url': selfCanonicalUrl(siteConfig.url, route.path),
      'description': seo.value.metaDescription || toolDescription.value,
      'applicationCategory': 'DeveloperApplication',
      'operatingSystem': 'Any',
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD',
      },
      'publisher': {
        '@type': 'Organization',
        'name': siteConfig.name,
        'url': siteConfig.url,
      },
    },
  ],
})));
</script>

<template>
  <BaseLayout>
    <div class="tool-layout">
      <div class="tool-header">
        <div flex flex-nowrap items-center justify-between>
          <h1>
            {{ toolTitle }}
          </h1>

          <div>
            <FavoriteButton :tool="{ name: route.meta.name, path: canonicalPath } as Tool" />
          </div>
        </div>

        <div class="separator" />

        <div class="description">
          {{ toolDescription }}
        </div>
      </div>
    </div>

    <div class="tool-content">
      <slot />
    </div>

    <AdSlot placement="tool" />
    <ToolSeoSection :path="route.path" />
  </BaseLayout>
</template>

<style lang="less" scoped>
.tool-content {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;

  ::v-deep(& > *) {
    flex: 0 1 600px;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  ::v-deep(pre),
  ::v-deep(code),
  ::v-deep(table),
  ::v-deep(textarea),
  ::v-deep(.n-code),
  ::v-deep(.n-scrollbar),
  ::v-deep(.n-card),
  ::v-deep(.c-card) {
    max-width: 100%;
    min-width: 0;
  }

  ::v-deep(pre),
  ::v-deep(.n-code),
  ::v-deep(table) {
    overflow-x: auto;
  }
}

.tool-layout {
  max-width: 600px;
  width: 100%;
  min-width: 0;
  margin: 0 auto;
  box-sizing: border-box;

  .tool-header {
    padding: 40px 0;
    width: 100%;
    max-width: 100%;
    min-width: 0;

    h1 {
      opacity: 0.9;
      font-size: 40px;
      font-weight: 400;
      margin: 0;
      line-height: 1.15;
      overflow-wrap: anywhere;
    }

    .separator {
      width: 200px;
      height: 2px;
      background: rgb(161, 161, 161);
      opacity: 0.2;

      margin: 10px 0;
    }

    .description {
      margin: 0;

      opacity: 0.7;
    }
  }
}
</style>
