<script lang="ts" setup>
import { NIcon, useThemeVars } from 'naive-ui';

import { RouterLink } from 'vue-router';
import { Home2, Menu2 } from '@vicons/tabler';

import { storeToRefs } from 'pinia';
import HeroGradient from '../assets/hero-gradient.svg?component';
import LogoMark from '../assets/logo.svg?component';
import MenuLayout from '../components/MenuLayout.vue';
import NavbarButtons from '../components/NavbarButtons.vue';
import { useStyleStore } from '@/stores/style.store';
import { siteConfig } from '@/config/site';
import type { ToolCategory } from '@/tools/tools.types';
import { useToolStore } from '@/tools/tools.store';
import CollapsibleToolMenu from '@/components/CollapsibleToolMenu.vue';
import AdSlot from '@/components/AdSlot.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import LanguageSwitcher from '@/components/LanguageSwitcher.vue';
import { useLocalePath } from '@/composable/localePath';

const themeVars = useThemeVars();
const styleStore = useStyleStore();
const { t } = useI18n();

const toolStore = useToolStore();
const { favoriteTools, toolsByCategory } = storeToRefs(toolStore);
const { homePath } = useLocalePath();

const tools = computed<ToolCategory[]>(() => [
  ...(favoriteTools.value.length > 0 ? [{ name: t('tools.categories.favorite-tools'), components: favoriteTools.value }] : []),
  ...toolsByCategory.value,
]);
</script>

<template>
  <MenuLayout class="menu-layout" :class="{ isSmallScreen: styleStore.isSmallScreen }">
    <template #sider>
      <RouterLink :to="homePath" class="hero-wrapper">
        <HeroGradient class="gradient" />
        <div class="text-wrapper">
          <LogoMark class="logo" />
          <div class="title">
            {{ siteConfig.name }}
          </div>
          <div class="divider" />
          <div class="subtitle">
            {{ t('home.tagline') }}
          </div>
        </div>
      </RouterLink>

      <div class="sider-content">
        <div v-if="styleStore.isSmallScreen" flex flex-col items-center>
          <div flex justify-center>
            <NavbarButtons />
          </div>
        </div>

        <CollapsibleToolMenu :tools-by-category="tools" />

        <AdSlot placement="sidebar" />

        <div class="footer">
          <div>
            {{ siteConfig.name }}
          </div>
          <div>
            © {{ new Date().getFullYear() }} {{ siteConfig.name }}
          </div>
        </div>
      </div>
    </template>

    <template #content>
      <div flex items-center justify-center gap-2>
        <c-button
          circle
          variant="text"
          :aria-label="$t('home.toggleMenu')"
          @click="styleStore.isMenuCollapsed = !styleStore.isMenuCollapsed"
        >
          <NIcon size="25" :component="Menu2" />
        </c-button>

        <c-tooltip :tooltip="$t('home.home')" position="bottom">
          <c-button :to="homePath" circle variant="text" :aria-label="$t('home.home')">
            <NIcon size="25" :component="Home2" />
          </c-button>
        </c-tooltip>

        <command-palette />

        <LanguageSwitcher />

        <div>
          <NavbarButtons v-if="!styleStore.isSmallScreen" />
        </div>
      </div>
      <slot />
      <SiteFooter />
    </template>
  </MenuLayout>
</template>

<style lang="less" scoped>
.footer {
  text-align: center;
  color: #838587;
  margin-top: 20px;
  padding: 20px 0;
}

.sider-content {
  padding-top: 176px;
  padding-bottom: 40px;
}

.hero-wrapper {
  position: absolute;
  display: block;
  left: 0;
  width: 100%;
  z-index: 10;
  overflow: hidden;

  .gradient {
    margin-top: -65px;
  }

  .text-wrapper {
    position: absolute;
    left: 0;
    width: 100%;
    text-align: center;
    top: 12px;
    color: #fff;
    padding: 0 12px;

    .logo {
      width: 36px;
      height: 36px;
      margin: 0 auto 6px;
      display: block;
    }

    .title {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .divider {
      width: 50px;
      height: 2px;
      border-radius: 4px;
      background-color: v-bind('themeVars.primaryColor');
      margin: 6px auto 5px;
    }

    .subtitle {
      font-size: 12px;
      line-height: 1.35;
      opacity: 0.92;
    }
  }
}
</style>
