<script setup lang="ts">
import {
  DEFAULT_MODELS,
  PRICING_REFERENCE_DATE,
  SAMPLE_PROMPT,
} from './llm-token-counter.models';
import {
  applyCustomRates,
  buildCostSummary,
  compareModelCosts,
  formatModelLabel,
  formatUsd,
  resolveTokenCounts,
} from './llm-token-counter.service';
import { useCopy } from '@/composable/copy';

const { t } = useI18n();

const prompt = ref('');
const expectedOutputTokens = ref(256);
const outputMultiplier = ref(1);
const usePromptEstimateForOutput = ref(false);
const customInputPerMillion = ref<number | null>(null);
const customOutputPerMillion = ref<number | null>(null);

const counts = computed(() => resolveTokenCounts({
  prompt: prompt.value,
  expectedOutputTokens: expectedOutputTokens.value ?? 0,
  outputMultiplier: outputMultiplier.value ?? 0,
  usePromptEstimateForOutput: usePromptEstimateForOutput.value,
}));

const models = computed(() => applyCustomRates({
  models: DEFAULT_MODELS,
  customInputPerMillion: customInputPerMillion.value,
  customOutputPerMillion: customOutputPerMillion.value,
}));

const rows = computed(() => compareModelCosts({
  models: models.value,
  inputTokens: counts.value.inputTokens,
  outputTokens: counts.value.outputTokens,
}));

const summary = computed(() => buildCostSummary({
  promptEstimate: counts.value.promptEstimate,
  inputTokens: counts.value.inputTokens,
  outputTokens: counts.value.outputTokens,
  rows: rows.value,
  pricingDate: PRICING_REFERENCE_DATE,
}));

const { copy: copySummary } = useCopy({ source: summary, text: computed(() => t('tools.llm-token-counter.copiedSummary')) });

function loadSample() {
  prompt.value = SAMPLE_PROMPT;
}
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-prompt" @click="loadSample">
          {{ t('tools.llm-token-counter.loadSample') }}
        </c-button>
        <c-button data-test-id="copy-summary" :disabled="prompt.length === 0" @click="copySummary()">
          {{ t('tools.llm-token-counter.copySummary') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="prompt"
        :label="t('tools.llm-token-counter.promptLabel')"
        :placeholder="t('tools.llm-token-counter.promptPlaceholder')"
        multiline
        rows="8"
        raw-text
        monospace
        test-id="prompt-input"
      />

      <div mt-4 flex flex-wrap gap-4>
        <n-statistic :label="t('tools.llm-token-counter.characters')" :value="counts.promptEstimate.characters" />
        <n-statistic :label="t('tools.llm-token-counter.words')" :value="counts.promptEstimate.words" />
        <n-statistic :label="t('tools.llm-token-counter.lines')" :value="counts.promptEstimate.lines" />
        <n-statistic :label="t('tools.llm-token-counter.estimatedTokens')" :value="counts.promptEstimate.tokens" />
        <span data-test-id="token-count" hidden>{{ counts.promptEstimate.tokens }}</span>
      </div>

      <c-alert mt-4>
        {{ t('tools.llm-token-counter.estimationMethod') }}
      </c-alert>
    </c-card>

    <c-card mt-4 :title="t('tools.llm-token-counter.outputCardTitle')">
      <n-space vertical>
        <n-checkbox v-model:checked="usePromptEstimateForOutput">
          {{ t('tools.llm-token-counter.estimateOutputFromPrompt') }}
        </n-checkbox>
        <div flex flex-wrap gap-3>
          <n-form-item v-if="!usePromptEstimateForOutput" :label="t('tools.llm-token-counter.expectedOutputTokens')">
            <n-input-number v-model:value="expectedOutputTokens" :min="0" data-test-id="output-tokens" />
          </n-form-item>
          <n-form-item v-else :label="t('tools.llm-token-counter.outputMultiplier')">
            <n-input-number v-model:value="outputMultiplier" :min="0" :step="0.1" />
          </n-form-item>
          <n-form-item :label="t('tools.llm-token-counter.customInputRate')">
            <n-input-number v-model:value="customInputPerMillion" :min="0" :step="0.01" clearable />
          </n-form-item>
          <n-form-item :label="t('tools.llm-token-counter.customOutputRate')">
            <n-input-number v-model:value="customOutputPerMillion" :min="0" :step="0.01" clearable />
          </n-form-item>
        </div>
      </n-space>
    </c-card>

    <c-card mt-4 :title="t('tools.llm-token-counter.costComparison')">
      <p mb-3 op-70>
        {{ t('tools.llm-token-counter.pricingNote', { date: PRICING_REFERENCE_DATE }) }}
      </p>
      <div overflow-x-auto>
        <table w-full data-test-id="cost-table">
          <thead>
            <tr>
              <th text-left>
                {{ t('tools.llm-token-counter.model') }}
              </th>
              <th text-right>
                {{ t('tools.llm-token-counter.input') }}
              </th>
              <th text-right>
                {{ t('tools.llm-token-counter.output') }}
              </th>
              <th text-right>
                {{ t('tools.llm-token-counter.totalPerRequest') }}
              </th>
              <th text-right>
                {{ t('tools.llm-token-counter.costPerThousand') }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.model.id">
              <td>
                {{ formatModelLabel(row.model) }}
              </td>
              <td text-right>
                {{ formatUsd(row.inputCost) }}
              </td>
              <td text-right>
                {{ formatUsd(row.outputCost) }}
              </td>
              <td text-right>
                {{ formatUsd(row.totalCost) }}
              </td>
              <td text-right>
                {{ formatUsd(row.costPerThousand) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </c-card>
  </div>
</template>
