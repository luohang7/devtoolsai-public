<script setup lang="ts">
import type { JsonToTypesOptions, TypeScriptStyle, TypeTarget } from './json-to-types.models';
import { SAMPLE_JSON_ARRAY, SAMPLE_JSON_OBJECT } from './json-to-types.models';
import { convertJsonToTypes } from './json-to-types.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(SAMPLE_JSON_OBJECT);
const target = ref<TypeTarget>('typescript');
const typescriptStyle = ref<TypeScriptStyle>('interface');
const rootName = ref('Root');
const optionalFields = ref(true);
const nullableFields = ref(true);
const extractNested = ref(true);

const options = computed<JsonToTypesOptions>(() => ({
  rootName: rootName.value,
  target: target.value,
  typescriptStyle: typescriptStyle.value,
  optionalFields: optionalFields.value,
  nullableFields: nullableFields.value,
  extractNested: extractNested.value,
}));

const result = computed(() => convertJsonToTypes(input.value, options.value));
const outputLanguage = computed(() => {
  if (target.value === 'go') {
    return 'go';
  }
  if (target.value === 'pydantic') {
    return 'python';
  }
  return 'typescript';
});

const targetOptions = computed(() => [
  { label: 'TypeScript', value: 'typescript' },
  { label: t('tools.json-to-types.goStruct'), value: 'go' },
  { label: t('tools.json-to-types.pythonPydantic'), value: 'pydantic' },
  { label: 'Zod', value: 'zod' },
]);

const typescriptStyleOptions = computed(() => [
  { label: 'interface', value: 'interface' },
  { label: 'type', value: 'type' },
]);

const errorText = computed(() => {
  const error = result.value.error;
  if (!error) {
    return '';
  }
  if (error.startsWith('Invalid JSON:')) {
    return t('tools.json-to-types.invalidJsonDetail', { message: error.slice('Invalid JSON:'.length).trim() });
  }
  return error;
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-object" @click="input = SAMPLE_JSON_OBJECT">
          {{ t('tools.json-to-types.sampleObject') }}
        </c-button>
        <c-button data-test-id="sample-array" @click="input = SAMPLE_JSON_ARRAY">
          {{ t('tools.json-to-types.sampleArray') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.json-to-types.inputLabel')"
        :placeholder="t('tools.json-to-types.inputPlaceholder')"
        multiline
        rows="12"
        raw-text
        monospace
        test-id="json-input"
      />

      <c-alert v-if="result.error" mt-3 data-test-id="json-error">
        {{ errorText }}
      </c-alert>
    </c-card>

    <c-card mt-4 :title="t('tools.json-to-types.outputOptions')">
      <div flex flex-wrap gap-3>
        <c-select
          v-model:value="target"
          :label="t('tools.json-to-types.target')"
          :options="targetOptions"
        />
        <c-select
          v-if="target === 'typescript'"
          v-model:value="typescriptStyle"
          :label="t('tools.json-to-types.typescriptStyle')"
          :options="typescriptStyleOptions"
        />
        <c-input-text v-model:value="rootName" :label="t('tools.json-to-types.rootName')" />
      </div>
      <n-space mt-3>
        <n-checkbox v-model:checked="optionalFields">
          {{ t('tools.json-to-types.optionalFields') }}
        </n-checkbox>
        <n-checkbox v-model:checked="nullableFields">
          {{ t('tools.json-to-types.nullableFields') }}
        </n-checkbox>
        <n-checkbox v-model:checked="extractNested">
          {{ t('tools.json-to-types.extractNested') }}
        </n-checkbox>
      </n-space>
    </c-card>

    <c-card mt-4 :title="t('tools.json-to-types.generatedTypes')">
      <div data-test-id="types-output">
        <TextareaCopyable :value="result.output" :language="outputLanguage" />
      </div>
    </c-card>
  </div>
</template>
