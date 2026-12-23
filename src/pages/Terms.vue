<script setup lang="ts">
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath } from '@/i18n/locale';

const route = useRoute();
const { t } = useI18n();
const isZh = computed(() => localeFromPath(route.path) === 'zh');

usePageSeo(computed(() => ({
  title: t('legal.termsTitle'),
  description: t('legal.termsDescription', { name: siteConfig.name }),
  path: route.path,
})));
</script>

<template>
  <article class="legal-page">
    <template v-if="isZh">
      <h1>使用条款</h1>
      <p>最近更新：2026 年 12 月 20 日</p>
      <p>
        使用 {{ siteConfig.url }} 上的 {{ siteConfig.name }}，即表示你同意这些条款。
      </p>

      <h2>服务说明</h2>
      <p>
        {{ siteConfig.name }} 提供基于浏览器的开发者工具，以便利日常工作。工具可能会变更；在生产环境依赖结果之前，请自行核验。
      </p>

      <h2>可接受的使用方式</h2>
      <p>
        你可以将本站用于合法的开发、学习和运维工作。你不得滥用本服务、试图干扰其运行，或利用它侵犯他人权利。
      </p>

      <h2>无担保</h2>
      <p>
        本站按“现状”提供，不作任何形式的担保。我们不保证工具没有错误、不会中断，或适合某一特定用途。
      </p>

      <h2>责任限制</h2>
      <p>
        在法律允许的最大范围内，{{ siteConfig.name }} 及其运营方不对因你使用这些工具而产生的间接、附带或后果性损害承担责任。
      </p>

      <h2>开源许可证</h2>
      <p>
        本软件依据 GNU GPL-3.0 许可证分发。本部署的网站内容、品牌和原创 SEO 文案仍受这些条款约束。上游 IT Tools 的版权声明予以保留。
      </p>

      <h2>联系</h2>
      <p>
        有关这些条款的问题可发送至
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>。
      </p>
    </template>

    <template v-else>
      <h1>Terms of Use</h1>
      <p>Last updated: 20 December 2026</p>
      <p>
        By using {{ siteConfig.name }} at {{ siteConfig.url }}, you agree to these terms.
      </p>

      <h2>The service</h2>
      <p>
        {{ siteConfig.name }} provides browser-based developer utilities for convenience. Tools may
        change, and results should be verified before you rely on them in production.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You may use the site for lawful development, learning, and operational work. You may not abuse
        the service, attempt to disrupt it, or use it to violate the rights of others.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided “as is” without warranties of any kind. We do not guarantee that a tool is
        error-free, uninterrupted, or suitable for a particular purpose.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {{ siteConfig.name }} and its operators are not liable
        for indirect, incidental, or consequential damages arising from your use of the tools.
      </p>

      <h2>Open-source license</h2>
      <p>
        The software is distributed under the GNU GPL-3.0 license. The website content, branding, and
        original SEO copy of this deployment remain subject to these terms. Upstream IT Tools copyright
        notices are preserved.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>.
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

.legal-page h2 {
  margin-top: 28px;
}

.legal-page a {
  color: #2563eb;
}
</style>
