<script setup lang="ts">
import { getToolByPath } from '@/seo/catalog';
import { getToolSeoContent } from '@/seo/tool-seo';
import { useLocalePath } from '@/composable/localePath';
import { stripLocalePrefix } from '@/i18n/locale';

const props = defineProps<{
  path: string
}>();

const { t } = useI18n();
const { localizePath } = useLocalePath();

const content = computed(() => getToolSeoContent(props.path));
const relatedTools = computed(() =>
  content.value.relatedPaths
    .map((path) => {
      const tool = getToolByPath(path);
      if (!tool) {
        return undefined;
      }
      const key = stripLocalePrefix(tool.path).replace(/^\//, '');
      return {
        ...tool,
        name: t(`tools.${key}.title`, tool.name),
        description: t(`tools.${key}.description`, tool.description),
      };
    })
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool)),
);
</script>

<template>
  <section class="tool-seo" data-seo-section>
    <article>
      <h2>{{ content.whatIsHeading }}</h2>
      <p v-for="(paragraph, index) in content.whatIs" :key="`what-${index}`">
        {{ paragraph }}
      </p>

      <h2>{{ content.howToHeading }}</h2>
      <ol>
        <li v-for="(step, index) in content.howToSteps" :key="`step-${index}`">
          {{ step }}
        </li>
      </ol>

      <h2>{{ t('seo.faqHeading') }}</h2>
      <div v-for="faq in content.faqs" :key="faq.question" class="tool-seo__faq">
        <h3>{{ faq.question }}</h3>
        <p>{{ faq.answer }}</p>
      </div>
    </article>

    <aside v-if="relatedTools.length > 0" class="tool-seo__related">
      <h2>{{ t('seo.relatedHeading') }}</h2>
      <div class="tool-seo__cards">
        <RouterLink
          v-for="tool in relatedTools"
          :key="tool.path"
          :to="localizePath(tool.path)"
          class="tool-seo__card"
        >
          <strong>{{ tool.name }}</strong>
          <span>{{ tool.description }}</span>
        </RouterLink>
      </div>
    </aside>
  </section>
</template>

<style scoped lang="less">
.tool-seo {
  max-width: 920px;
  margin: 40px auto 0;
  padding: 8px 4px 24px;
  line-height: 1.7;
}

.tool-seo h2 {
  margin: 28px 0 10px;
  font-size: 24px;
  font-weight: 650;
}

.tool-seo h3 {
  margin: 0 0 6px;
  font-size: 16px;
}

.tool-seo p,
.tool-seo li {
  opacity: 0.86;
}

.tool-seo__faq {
  margin-bottom: 16px;
}

.tool-seo__cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.tool-seo__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  background: rgba(148, 163, 184, 0.06);
}

.tool-seo__card span {
  font-size: 13px;
  opacity: 0.75;
}

.tool-seo__card:hover {
  border-color: #2563eb;
}
</style>
