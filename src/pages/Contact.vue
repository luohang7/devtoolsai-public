<script setup lang="ts">
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath } from '@/i18n/locale';
import { useLocalePath } from '@/composable/localePath';

const route = useRoute();
const { t } = useI18n();
const { localizePath } = useLocalePath();
const isZh = computed(() => localeFromPath(route.path) === 'zh');

usePageSeo(computed(() => ({
  title: t('legal.contactTitle'),
  description: t('legal.contactDescription', { name: siteConfig.name, email: siteConfig.contactEmail }),
  path: route.path,
})));
</script>

<template>
  <article class="legal-page">
    <template v-if="isZh">
      <h1>联系 {{ siteConfig.name }}</h1>
      <p>
        我们会阅读每一封关于缺陷、缺失工具、隐私请求和合作想法的来信。
      </p>
      <p>
        邮箱：
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>
      </p>
      <p>
        如果你要报告问题，请附上工具名称、页面 URL，以及一份已脱敏的示例。请不要发送真实密钥、密码或私钥。
      </p>
      <p>
        有关许可的问题，请查看
        <RouterLink :to="localizePath('/about')">
          关于
        </RouterLink>
        页面，以及随源代码一同提供的 GPL-3.0 许可证。
      </p>
    </template>

    <template v-else>
      <h1>Contact {{ siteConfig.name }}</h1>
      <p>
        We read every message about bugs, missing tools, privacy requests, and partnership ideas.
      </p>
      <p>
        Email:
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>
      </p>
      <p>
        Please include the tool name, the page URL, and a redacted example if you are reporting a
        problem. Do not send live secrets, passwords, or private keys.
      </p>
      <p>
        For licensing questions, see the
        <RouterLink :to="localizePath('/about')">
          About
        </RouterLink>
        page and the GPL-3.0 license that ships with the source code.
      </p>
    </template>
  </article>
</template>

<style scoped lang="less">
.legal-page {
  max-width: 760px;
  margin: 40px auto;
  line-height: 1.7;
}

.legal-page a {
  color: #2563eb;
}
</style>
