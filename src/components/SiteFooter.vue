<script setup lang="ts">
import { siteConfig } from '@/config/site';
import { useLocalePath } from '@/composable/localePath';

const year = new Date().getFullYear();
const { localizePath } = useLocalePath();
const { t } = useI18n();
</script>

<template>
  <footer class="site-footer">
    <nav class="site-footer__links" :aria-label="t('footer.navLabel')">
      <RouterLink :to="localizePath('/about')">
        {{ t('footer.about') }}
      </RouterLink>
      <RouterLink :to="localizePath('/privacy-policy')">
        {{ t('footer.privacy') }}
      </RouterLink>
      <RouterLink :to="localizePath('/terms')">
        {{ t('footer.terms') }}
      </RouterLink>
      <RouterLink :to="localizePath('/contact')">
        {{ t('footer.contact') }}
      </RouterLink>
    </nav>
    <p class="site-footer__copy">
      {{ t('footer.copy', { year, name: siteConfig.name }) }}
      <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener noreferrer">GPL-3.0</a>
      {{ t('footer.licenseSuffix') }}
      <a href="https://github.com/CorentinTh/it-tools" target="_blank" rel="noopener noreferrer">IT Tools</a>
      {{ t('footer.attribution') }}
    </p>
  </footer>
</template>

<style scoped lang="less">
.site-footer {
  margin-top: 48px;
  padding: 24px 0 8px;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  text-align: center;
  color: #64748b;
  font-size: 13px;
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-bottom: 10px;

  a {
    color: inherit;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
}

.site-footer__copy {
  margin: 0;
  line-height: 1.6;

  a {
    color: inherit;
  }
}
</style>
