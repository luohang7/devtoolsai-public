<script setup lang="ts">
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/seo/usePageSeo';
import { localeFromPath } from '@/i18n/locale';

const route = useRoute();
const { t } = useI18n();
const isZh = computed(() => localeFromPath(route.path) === 'zh');

usePageSeo(computed(() => ({
  title: t('legal.aboutTitle'),
  description: t('legal.aboutDescription', { name: siteConfig.name }),
  path: route.path,
})));
</script>

<template>
  <article class="legal-page">
    <template v-if="isZh">
      <h1>关于 {{ siteConfig.name }}</h1>
      <p>
        {{ siteConfig.name }} 是一套注重速度与隐私的开发者和 AI 实用工具集合。
        你可以在浏览器中格式化 JSON、解码 JWT、测试正则表达式、转换时间戳，并完成许多日常工程任务，无需安装桌面应用。
      </p>
      <p>
        大多数工具在浏览器本地运行。这样工作流更快，也减少了把内容发送到远程处理接口的必要。你可以在笔记本、平板或手机上使用本站。
      </p>

      <h2>开源署名</h2>
      <p>
        {{ siteConfig.name }} 基于 Corentin Thomasset 及其贡献者创建的开源项目
        <a href="https://github.com/CorentinTh/it-tools" target="_blank" rel="noopener noreferrer">IT Tools</a>
        构建。原始作品采用 GNU 通用公共许可证第 3.0 版。我们保留原始版权声明，并以相同的 GPL-3.0 许可证分发这一修改版本。
      </p>
      <p>
        本发行版中的修改包括品牌重塑、基于环境变量的配置、面向搜索引擎的预渲染、法律页面、可选分析、可选广告位，以及自托管部署自动化。原始捐赠与赞助链接已移除。
      </p>
      <p>
        你可以在项目的 <code>LICENSE</code> 文件中阅读完整许可证。如果你以二进制或托管形式获得本软件，你有权依据 GPL-3.0 获得对应的源代码。
      </p>
      <p>
        当前托管站点对应的修改版 {{ siteConfig.name }} 源代码以 GPL-3.0 发布在公开镜像仓库
        <a href="https://github.com/luohang7/devtoolsai-public" target="_blank" rel="noopener noreferrer">https://github.com/luohang7/devtoolsai-public</a>。
      </p>

      <h2>你可以在这里做什么</h2>
      <ul>
        <li>转换并检查 JSON、YAML、CSV、XML 和 TOML。</li>
        <li>进行 Base64 编码、解析 URL，并解码 JWT。</li>
        <li>生成 UUID、令牌、哈希和 cron 表达式。</li>
        <li>测试正则表达式，并将 Docker run 命令转换为 Compose 文件。</li>
      </ul>

      <h2>联系我们</h2>
      <p>
        问题、更正或合作意向可发送至
        <a :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>。
      </p>
    </template>

    <template v-else>
      <h1>About {{ siteConfig.name }}</h1>
      <p>
        {{ siteConfig.name }} is a fast, privacy-minded collection of developer and AI utility tools.
        Format JSON, decode JWTs, test regular expressions, convert timestamps, and run dozens of other
        everyday engineering tasks without installing a desktop app.
      </p>
      <p>
        Most tools run in your browser. That keeps the workflow quick and reduces the need to send
        payloads to a remote processing API. You can use the site on a laptop, tablet, or phone.
      </p>

      <h2>Open-source attribution</h2>
      <p>
        {{ siteConfig.name }} is built from the open-source
        <a href="https://github.com/CorentinTh/it-tools" target="_blank" rel="noopener noreferrer">IT Tools</a>
        project created by Corentin Thomasset and its contributors. The original work is licensed under
        the GNU General Public License v3.0. We preserve the original copyright notices and distribute
        this modified version under the same GPL-3.0 license.
      </p>
      <p>
        Modifications in this distribution include rebranding, environment-based configuration,
        search-engine prerendering, legal pages, optional analytics, optional advertising slots, and
        self-hosted deployment automation. Original donation and sponsorship links have been removed.
      </p>
      <p>
        You can read the full license in the project <code>LICENSE</code> file. If you received this
        software in binary or hosted form, you are entitled to the corresponding source code under
        GPL-3.0.
      </p>
      <p>
        The modified {{ siteConfig.name }} source code for this hosted deployment is published under
        GPL-3.0 in the public mirror repository
        <a href="https://github.com/luohang7/devtoolsai-public" target="_blank" rel="noopener noreferrer">https://github.com/luohang7/devtoolsai-public</a>.
      </p>

      <h2>What you can do here</h2>
      <ul>
        <li>Convert and inspect JSON, YAML, CSV, XML, and TOML.</li>
        <li>Encode Base64, parse URLs, and decode JWTs.</li>
        <li>Generate UUIDs, tokens, hashes, and cron expressions.</li>
        <li>Test regular expressions and convert Docker run commands to Compose files.</li>
      </ul>

      <h2>Contact</h2>
      <p>
        Questions, corrections, or partnership notes can be sent to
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

.legal-page h1 {
  margin-bottom: 12px;
}

.legal-page h2 {
  margin-top: 28px;
}

.legal-page a {
  color: #2563eb;
}
</style>
