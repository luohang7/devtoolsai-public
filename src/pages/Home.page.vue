<script setup lang="ts">
import { IconDragDrop } from '@tabler/icons-vue';
import { computed, ref } from 'vue';
import Draggable from 'vuedraggable';
import ToolCard from '../components/ToolCard.vue';
import { useToolStore } from '@/tools/tools.store';
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath, selfCanonicalUrl } from '@/i18n/locale';

const toolStore = useToolStore();
const route = useRoute();
const { t } = useI18n();
const moreUtilitiesOpen = ref(false);

usePageSeo(computed(() => {
  const locale = localeFromPath(route.path);
  const title = locale === 'zh' ? t('home.tagline') : siteConfig.tagline;
  const description = locale === 'zh'
    ? t('home.seoDescription', { name: siteConfig.name })
    : `${siteConfig.name} is a free collection of private, browser-based developer and AI utility tools. Format JSON, decode JWTs, test regex, convert timestamps, and more.`;

  return {
    title,
    description,
    path: route.path,
    jsonLd: [
      {
        '@type': 'WebApplication',
        'name': siteConfig.name,
        'url': selfCanonicalUrl(siteConfig.url, route.path),
        'description': title,
        'applicationCategory': 'DeveloperApplication',
        'operatingSystem': 'Any',
      },
    ],
  };
}));

const favoriteTools = computed(() => toolStore.favoriteTools);

function onUpdateFavoriteTools() {
  toolStore.updateFavoriteTools(favoriteTools.value);
}

function toggleMoreUtilities() {
  moreUtilitiesOpen.value = !moreUtilitiesOpen.value;
}
</script>

<template>
  <div class="pt-50px">
    <header class="home-hero">
      <h1>{{ siteConfig.name }}</h1>
      <p>{{ t('home.hero') }}</p>
    </header>

    <div class="grid-wrapper">
      <transition name="height">
        <div v-if="toolStore.favoriteTools.length > 0">
          <h3 class="mb-5px mt-25px text-neutral-400 font-500">
            {{ $t('home.categories.favoriteTools') }}
            <c-tooltip :tooltip="$t('home.categories.favoritesDndToolTip')">
              <n-icon :component="IconDragDrop" size="18" />
            </c-tooltip>
          </h3>
          <Draggable
            :list="favoriteTools"
            class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4"
            ghost-class="ghost-favorites-draggable"
            item-key="name"
            @end="onUpdateFavoriteTools"
          >
            <template #item="{ element: tool }">
              <ToolCard :tool="tool" />
            </template>
          </Draggable>
        </div>
      </transition>

      <div v-if="toolStore.newTools.length > 0">
        <h3 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.newestTools') }}
        </h3>
        <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolCard v-for="tool in toolStore.newTools" :key="tool.name" :tool="tool" />
        </div>
      </div>

      <section data-test-id="home-ai-tools">
        <h2 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.aiTools') }}
        </h2>
        <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolCard v-for="tool in toolStore.homepageAiTools" :key="tool.path" :tool="tool" />
        </div>
      </section>

      <section data-test-id="home-top-tools">
        <h2 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.topTools') }}
        </h2>
        <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolCard v-for="tool in toolStore.homepageTopTools" :key="tool.path" :tool="tool" />
        </div>
      </section>

      <section data-test-id="home-core-tools">
        <h2 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.coreTools') }}
        </h2>
        <div v-for="category in toolStore.homepageCoreToolsByCategory" :key="category.name">
          <h3 class="mb-5px mt-18px text-neutral-400 font-500">
            {{ category.name }}
          </h3>
          <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
            <ToolCard v-for="tool in category.components" :key="tool.path" :tool="tool" />
          </div>
        </div>
      </section>

      <section data-test-id="home-more-utilities">
        <button
          type="button"
          class="more-utilities-toggle"
          data-test-id="toggle-more-utilities"
          :aria-expanded="moreUtilitiesOpen"
          @click="toggleMoreUtilities"
        >
          <span :class="{ 'rotate-90': moreUtilitiesOpen }" class="more-utilities-chevron">
            <icon-mdi-chevron-right />
          </span>
          <span>{{ moreUtilitiesOpen ? t('home.categories.hideMoreUtilities') : t('home.categories.moreUtilities') }}</span>
        </button>
        <div
          v-show="moreUtilitiesOpen"
          class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4"
          data-test-id="more-utilities-grid"
        >
          <ToolCard v-for="tool in toolStore.homepageMoreUtilities" :key="tool.path" :tool="tool" />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="less">
.home-hero {
  max-width: 760px;
  margin: 0 auto 12px;
  text-align: center;

  h1 {
    margin: 0 0 8px;
    font-size: 36px;
    font-weight: 700;
  }

  p {
    margin: 0;
    opacity: 0.75;
    line-height: 1.6;
  }
}

.more-utilities-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 28px 0 12px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  opacity: 0.7;
}

.more-utilities-chevron {
  display: inline-flex;
  transition: transform 0.2s ease;
}

.height-enter-active,
.height-leave-active {
  transition: all 0.5s ease-in-out;
  overflow: hidden;
  max-height: 500px;
}

.height-enter-from,
.height-leave-to {
  max-height: 42px;
  overflow: hidden;
  opacity: 0;
  margin-bottom: 0;
}

.ghost-favorites-draggable {
  opacity: 0.4;
  background-color: #ccc;
  border: 2px dashed #666;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  transform: scale(1.1);
  animation: ghost-favorites-draggable-animation 0.2s ease-out;
}

@keyframes ghost-favorites-draggable-animation {
  0% {
    opacity: 0;
    transform: scale(0.9);
  }
  100% {
    opacity: 0.4;
    transform: scale(1.0);
  }
}
</style>
