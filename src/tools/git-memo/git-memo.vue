<script setup lang="ts">
import { useThemeVars } from 'naive-ui';
import type { Component } from 'vue';
import MemoEn from './git-memo.content.md';

const themeVars = useThemeVars();
const { locale } = useI18n();

const zhMemoModules = import.meta.glob<{ default: Component }>('./git-memo.content.zh.md', { eager: true });
const MemoZh = zhMemoModules['./git-memo.content.zh.md']?.default;

const Memo = computed(() => (locale.value === 'zh' && MemoZh ? MemoZh : MemoEn));
</script>

<template>
  <div>
    <component :is="Memo" />
  </div>
</template>

<style lang="less" scoped>
::v-deep(pre) {
  margin: 0;
  padding: 15px 22px;
  background-color: v-bind('themeVars.cardColor');
  border-radius: 4px;
  overflow: auto;
}
</style>
