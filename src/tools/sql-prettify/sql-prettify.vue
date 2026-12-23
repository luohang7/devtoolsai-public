<script setup lang="ts">
import { type FormatOptionsWithLanguage, format as formatSQL } from 'sql-formatter';
import TextareaCopyable from '@/components/TextareaCopyable.vue';
import { useStyleStore } from '@/stores/style.store';

const { t } = useI18n();
const inputElement = ref<HTMLElement>();
const styleStore = useStyleStore();
const config = reactive<FormatOptionsWithLanguage>({
  keywordCase: 'upper',
  useTabs: false,
  language: 'sql',
  indentStyle: 'standard',
  tabulateAlias: true,
});

const rawSQL = ref('select field1,field2,field3 from my_table where my_condition;');
const prettySQL = computed(() => formatSQL(rawSQL.value, config));

const dialectOptions = computed(() => [
  { label: t('tools.sql-prettify.dialectBigquery'), value: 'bigquery' },
  { label: t('tools.sql-prettify.dialectDb2'), value: 'db2' },
  { label: t('tools.sql-prettify.dialectHive'), value: 'hive' },
  { label: t('tools.sql-prettify.dialectMariadb'), value: 'mariadb' },
  { label: t('tools.sql-prettify.dialectMysql'), value: 'mysql' },
  { label: t('tools.sql-prettify.dialectN1ql'), value: 'n1ql' },
  { label: t('tools.sql-prettify.dialectPlsql'), value: 'plsql' },
  { label: t('tools.sql-prettify.dialectPostgresql'), value: 'postgresql' },
  { label: t('tools.sql-prettify.dialectRedshift'), value: 'redshift' },
  { label: t('tools.sql-prettify.dialectSpark'), value: 'spark' },
  { label: t('tools.sql-prettify.dialectSql'), value: 'sql' },
  { label: t('tools.sql-prettify.dialectSqlite'), value: 'sqlite' },
  { label: t('tools.sql-prettify.dialectTsql'), value: 'tsql' },
]);

const keywordCaseOptions = computed(() => [
  { label: t('tools.sql-prettify.keywordUpper'), value: 'upper' },
  { label: t('tools.sql-prettify.keywordLower'), value: 'lower' },
  { label: t('tools.sql-prettify.keywordPreserve'), value: 'preserve' },
]);

const indentStyleOptions = computed(() => [
  { label: t('tools.sql-prettify.indentStandard'), value: 'standard' },
  { label: t('tools.sql-prettify.indentTabularLeft'), value: 'tabularLeft' },
  { label: t('tools.sql-prettify.indentTabularRight'), value: 'tabularRight' },
]);
</script>

<template>
  <div style="flex: 0 0 100%">
    <div style="max-width: 600px" :class="{ 'flex-col': styleStore.isSmallScreen }" mx-auto mb-5 flex gap-2>
      <c-select
        v-model:value="config.language"
        flex-1
        :label="t('tools.sql-prettify.dialect')"
        :options="dialectOptions"
      />
      <c-select
        v-model:value="config.keywordCase" :label="t('tools.sql-prettify.keywordCase')"
        flex-1
        :options="keywordCaseOptions"
      />
      <c-select
        v-model:value="config.indentStyle" :label="t('tools.sql-prettify.indentStyle')"
        flex-1
        :options="indentStyleOptions"
      />
    </div>
  </div>

  <n-form-item :label="t('tools.sql-prettify.yourSqlQuery')">
    <c-input-text
      ref="inputElement"
      v-model:value="rawSQL"
      :placeholder="t('tools.sql-prettify.sqlPlaceholder')"
      rows="20"
      multiline
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      monospace
    />
  </n-form-item>
  <n-form-item :label="t('tools.sql-prettify.prettifiedQuery')">
    <TextareaCopyable :value="prettySQL" language="sql" :follow-height-of="inputElement" />
  </n-form-item>
</template>

<style lang="less" scoped>
.result-card {
  position: relative;
  .copy-button {
    position: absolute;
    top: 10px;
    right: 10px;
  }
}
</style>
