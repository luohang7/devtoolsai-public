<script setup lang="ts">
import type { SchemaFormat } from './llm-schema-generator.models';
import { SAMPLE_LEAD_JSON, SAMPLE_TICKET_JSON, SAMPLE_WEATHER_JSON } from './llm-schema-generator.models';
import { generateLlmSchemas } from './llm-schema-generator.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(SAMPLE_LEAD_JSON);
const format = ref<SchemaFormat>('openai');
const schemaName = ref('lead_extraction');
const schemaDescription = ref('Extract a sales lead from unstructured notes.');
const allRequired = ref(true);
const strictAdditionalProperties = ref(true);
const allowNullable = ref(false);

const result = computed(() => generateLlmSchemas(input.value, format.value, {
  name: schemaName.value,
  description: schemaDescription.value,
  allRequired: allRequired.value,
  strictAdditionalProperties: strictAdditionalProperties.value,
  allowNullable: allowNullable.value,
}));

const formatOptions = computed(() => [
  { label: t('tools.llm-schema-generator.formatOpenai'), value: 'openai' },
  { label: t('tools.llm-schema-generator.formatAnthropic'), value: 'anthropic' },
  { label: t('tools.llm-schema-generator.formatGemini'), value: 'gemini' },
  { label: t('tools.llm-schema-generator.formatJsonSchema'), value: 'jsonschema' },
]);

const errorText = computed(() => {
  const error = result.value.error;
  if (!error) {
    return '';
  }
  if (error.startsWith('Invalid JSON:')) {
    return t('tools.llm-schema-generator.invalidJsonDetail', { message: error.slice('Invalid JSON:'.length).trim() });
  }
  if (error.startsWith('Sample JSON must be')) {
    return t('tools.llm-schema-generator.needObject');
  }
  return error;
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-lead" @click="input = SAMPLE_LEAD_JSON">
          {{ t('tools.llm-schema-generator.sampleLead') }}
        </c-button>
        <c-button data-test-id="sample-ticket" @click="input = SAMPLE_TICKET_JSON">
          {{ t('tools.llm-schema-generator.sampleTicket') }}
        </c-button>
        <c-button data-test-id="sample-weather" @click="input = SAMPLE_WEATHER_JSON">
          {{ t('tools.llm-schema-generator.sampleWeather') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.llm-schema-generator.inputLabel')"
        :placeholder="t('tools.llm-schema-generator.inputPlaceholder')"
        multiline
        rows="12"
        raw-text
        monospace
        test-id="schema-input"
      />
      <c-alert v-if="result.error" mt-3 data-test-id="schema-error">
        {{ errorText }}
      </c-alert>
    </c-card>

    <c-card mt-4 :title="t('tools.llm-schema-generator.optionsTitle')">
      <c-input-text v-model:value="schemaName" :label="t('tools.llm-schema-generator.nameLabel')" mb-3 />
      <c-input-text v-model:value="schemaDescription" :label="t('tools.llm-schema-generator.descriptionLabel')" mb-3 />
      <n-space>
        <n-checkbox v-model:checked="allRequired">
          {{ t('tools.llm-schema-generator.allRequired') }}
        </n-checkbox>
        <n-checkbox v-model:checked="strictAdditionalProperties">
          {{ t('tools.llm-schema-generator.strictMode') }}
        </n-checkbox>
        <n-checkbox v-model:checked="allowNullable">
          {{ t('tools.llm-schema-generator.allowNullable') }}
        </n-checkbox>
      </n-space>
    </c-card>

    <c-card mt-4>
      <c-select
        v-model:value="format"
        :label="t('tools.llm-schema-generator.formatLabel')"
        :options="formatOptions"
        mb-4
        data-test-id="schema-format"
      />
      <div data-test-id="schema-output">
        <TextareaCopyable :value="result.output" language="json" />
      </div>
    </c-card>
  </div>
</template>
