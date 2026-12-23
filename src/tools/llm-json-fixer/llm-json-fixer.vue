<script setup lang="ts">
import type { RepairIndent } from './llm-json-fixer.models';
import { SAMPLE_FENCED_JSON, SAMPLE_PYTHON_DICT, SAMPLE_TRUNCATED_JSON } from './llm-json-fixer.models';
import { repairLlmJson } from './llm-json-fixer.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(SAMPLE_FENCED_JSON);
const autoClose = ref(true);
const indent = ref<RepairIndent>(2);

const result = computed(() => repairLlmJson(input.value, { autoClose: autoClose.value, indent: indent.value }));

const indentOptions = computed(() => [
  { label: t('tools.llm-json-fixer.indent2'), value: 2 },
  { label: t('tools.llm-json-fixer.indent4'), value: 4 },
  { label: t('tools.llm-json-fixer.minify'), value: 'minify' },
]);

const logText = computed(() => {
  if (result.value.log.length === 0 && !result.value.error) {
    return t('tools.llm-json-fixer.emptyLog');
  }
  const lines = result.value.log.map(entry => t(`tools.llm-json-fixer.log.${entry.code}`, entry.detail));
  if (result.value.error) {
    lines.push(t('tools.llm-json-fixer.parseError', {
      message: result.value.error.message,
      line: result.value.error.line,
      column: result.value.error.column,
    }));
  }
  return lines.join('\n');
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-fenced" @click="input = SAMPLE_FENCED_JSON">
          {{ t('tools.llm-json-fixer.sampleFenced') }}
        </c-button>
        <c-button data-test-id="sample-python" @click="input = SAMPLE_PYTHON_DICT">
          {{ t('tools.llm-json-fixer.samplePython') }}
        </c-button>
        <c-button data-test-id="sample-truncated" @click="input = SAMPLE_TRUNCATED_JSON">
          {{ t('tools.llm-json-fixer.sampleTruncated') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.llm-json-fixer.inputLabel')"
        :placeholder="t('tools.llm-json-fixer.inputPlaceholder')"
        multiline
        rows="12"
        raw-text
        monospace
        test-id="json-fixer-input"
      />

      <div mt-3 flex flex-wrap items-center gap-3>
        <n-checkbox v-model:checked="autoClose" data-test-id="auto-close">
          {{ t('tools.llm-json-fixer.autoClose') }}
        </n-checkbox>
        <c-select
          v-model:value="indent"
          :label="t('tools.llm-json-fixer.outputStyle')"
          :options="indentOptions"
        />
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.llm-json-fixer.outputTitle')">
      <div data-test-id="json-fixer-output">
        <TextareaCopyable :value="result.output" language="json" />
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.llm-json-fixer.logTitle')">
      <pre data-test-id="json-fixer-log" class="repair-log">{{ logText }}</pre>
    </c-card>
  </div>
</template>

<style scoped>
.repair-log {
  margin: 0;
  max-width: 100%;
  overflow-x: auto;
  white-space: pre-wrap;
  font-size: 13px;
  line-height: 1.6;
}
</style>
