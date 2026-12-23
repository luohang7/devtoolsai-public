<script setup lang="ts">
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath } from '@/i18n/locale';

const route = useRoute();
const { t } = useI18n();
const isZh = computed(() => localeFromPath(route.path) === 'zh');

usePageSeo(computed(() => ({
  title: t('legal.privacyTitle'),
  description: t('legal.privacyDescription', { name: siteConfig.name }),
  path: route.path,
})));
</script>

<template>
  <article class="legal-page">
    <template v-if="isZh">
      <h1>隐私政策</h1>
      <p>最近更新：2026 年 12 月 23 日</p>
      <p>
        本隐私政策说明你访问 {{ siteConfig.url }} 时，{{ siteConfig.name }}（“我们”）如何处理信息。
      </p>

      <h2>工具输入</h2>
      <p>
        本站工具按在浏览器中运行来设计。你粘贴到工具中的文本、文件和令牌，会在实现允许的情况下于本地处理。使用核心工具不需要创建账号。
      </p>
      <p>
        即便如此，也请谨慎对待任何在线页面。除非你信任当前设备和网络，否则不要粘贴生产环境密钥、私钥或真实凭据。
      </p>

      <h2>分析</h2>
      <p>
        本站已启用 Google Analytics 4（GA4），用于汇总、匿名的流量分析，例如访问量和热门工具。所有工具输入都 100% 留在你的浏览器本地处理，不会发送给分析服务。GA4 可能根据其自身政策设置 Cookie，或收集设备与使用信息。
      </p>

      <h2>广告</h2>
      <p>
        如果启用了广告，本站可能展示来自 Google AdSense 或类似合作方的广告。广告合作方可能使用 Cookie 或类似技术来衡量和个性化广告，具体取决于其政策以及你的浏览器设置。
      </p>

      <h2>本地存储</h2>
      <p>
        本站可能在浏览器本地存储中保存主题、语言、收藏工具和菜单状态等偏好。除非你主动清除，这些信息会留在你的设备上。
      </p>

      <h2>联系</h2>
      <p>
        如果你向 {{ siteConfig.contactEmail }} 发送邮件，我们只会使用你的邮件内容和地址来回复你的请求。
      </p>

      <h2>你的选择</h2>
      <p>
        你可以阻止 Cookie、使用隐私窗口，或禁用 JavaScript，但部分工具在没有 JavaScript 时无法工作。如有隐私问题，请联系
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>。
      </p>
    </template>

    <template v-else>
      <h1>Privacy Policy</h1>
      <p>Last updated: 23 December 2026</p>
      <p>
        This Privacy Policy explains how {{ siteConfig.name }} (“we”, “us”) handles information when you
        visit {{ siteConfig.url }}.
      </p>

      <h2>Tool input</h2>
      <p>
        The utilities on this site are designed to run in your browser. Text, files, and tokens that you
        paste into a tool are processed locally whenever the tool’s implementation allows it. We do not
        ask you to create an account to use the core tools.
      </p>
      <p>
        You should still treat any online page with care. Do not paste production secrets, private keys,
        or live credentials unless you trust the device and network you are using.
      </p>

      <h2>Analytics</h2>
      <p>
        Google Analytics 4 (GA4) is enabled for aggregated, anonymous traffic analytics such as page
        views and popular tools. All tool inputs stay 100% client-side in your browser and are not sent
        to analytics. GA4 may set cookies or collect device and usage information according to its own
        policies.
      </p>

      <h2>Advertising</h2>
      <p>
        If advertising is enabled, this site may display ads from Google AdSense or a similar partner.
        Ad partners may use cookies or similar technologies to measure and personalize ads, subject to
        their policies and your browser settings.
      </p>

      <h2>Local storage</h2>
      <p>
        The site may store preferences such as theme, locale, favorite tools, and menu state in your
        browser’s local storage. This information stays on your device unless you clear it.
      </p>

      <h2>Contact</h2>
      <p>
        If you email {{ siteConfig.contactEmail }}, we use your message and address only to respond to
        your request.
      </p>

      <h2>Your choices</h2>
      <p>
        You can block cookies, use a private window, or disable JavaScript, though some tools will not
        work without JavaScript. For privacy questions, contact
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
