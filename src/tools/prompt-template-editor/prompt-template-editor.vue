<script setup lang="ts">
import { SAMPLE_TEMPLATES } from './prompt-template-editor.models';
import {
  compressPrompt,
  defaultVariableValues,
  extractVariables,
  renderTemplate,
} from './prompt-template-editor.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';
import { useCopy } from '@/composable/copy';

const { t } = useI18n();

const template = ref(SAMPLE_TEMPLATES[0].template);
const values = ref<Record<string, string>>({
  language: 'TypeScript',
  artifact: 'function',
  goal: 'correctness and readability',
  code: 'function parseIds(input) {\n  return input.split(\',\').map(Number);\n}',
});

const collapseWhitespace = ref(true);
const trimTrailingSpaces = ref(true);
const collapseBlankLines = ref(true);
const normalizeMarkdown = ref(true);
const trimFillerPhrases = ref(false);

const variables = computed(() => extractVariables(template.value));

watch(variables, (next) => {
  values.value = defaultVariableValues(next, values.value);
}, { immediate: true });

const rendered = computed(() => renderTemplate(template.value, values.value));
const compression = computed(() => compressPrompt(rendered.value, {
  collapseWhitespace: collapseWhitespace.value,
  trimTrailingSpaces: trimTrailingSpaces.value,
  collapseBlankLines: collapseBlankLines.value,
  normalizeMarkdown: normalizeMarkdown.value,
  trimFillerPhrases: trimFillerPhrases.value,
}));

const { copy: copyRendered } = useCopy({ source: rendered, text: computed(() => t('tools.prompt-template-editor.copiedRendered')) });
const { copy: copyCompressed } = useCopy({ source: computed(() => compression.value.compressed), text: computed(() => t('tools.prompt-template-editor.copiedCompressed')) });

const presets = computed(() => SAMPLE_TEMPLATES.map(preset => ({
  ...preset,
  label: t(`tools.prompt-template-editor.presets.${preset.id}`),
})));

function loadPreset(id: string) {
  const preset = SAMPLE_TEMPLATES.find(item => item.id === id);
  if (preset) {
    template.value = preset.template;
  }
}
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button
          v-for="preset in presets"
          :key="preset.id"
          :data-test-id="`preset-${preset.id}`"
          @click="loadPreset(preset.id)"
        >
          {{ preset.label }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="template"
        :label="t('tools.prompt-template-editor.templateLabel')"
        :placeholder="t('tools.prompt-template-editor.templatePlaceholder')"
        multiline
        rows="10"
        raw-text
        monospace
        test-id="template-input"
      />
    </c-card>

    <c-card mt-4 :title="t('tools.prompt-template-editor.variables')">
      <p v-if="variables.length === 0" op-70>
        {{ t('tools.prompt-template-editor.noVariables') }}
      </p>
      <div v-for="variable in variables" :key="variable" mb-3>
        <c-input-text
          v-model:value="values[variable]"
          :label="variable"
          :placeholder="t('tools.prompt-template-editor.valueFor', { name: variable })"
          :test-id="`var-${variable}`"
        />
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.prompt-template-editor.renderedTitle')">
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="copy-rendered" @click="copyRendered()">
          {{ t('tools.prompt-template-editor.copyRendered') }}
        </c-button>
      </div>
      <div data-test-id="rendered-output">
        <TextareaCopyable :value="rendered" language="markdown" />
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.prompt-template-editor.compressor')">
      <n-space>
        <n-checkbox v-model:checked="collapseWhitespace">
          {{ t('tools.prompt-template-editor.collapseWhitespace') }}
        </n-checkbox>
        <n-checkbox v-model:checked="trimTrailingSpaces">
          {{ t('tools.prompt-template-editor.trimTrailingSpaces') }}
        </n-checkbox>
        <n-checkbox v-model:checked="collapseBlankLines">
          {{ t('tools.prompt-template-editor.collapseBlankLines') }}
        </n-checkbox>
        <n-checkbox v-model:checked="normalizeMarkdown">
          {{ t('tools.prompt-template-editor.normalizeMarkdown') }}
        </n-checkbox>
        <n-checkbox v-model:checked="trimFillerPhrases">
          {{ t('tools.prompt-template-editor.trimFillerPhrases') }}
        </n-checkbox>
      </n-space>

      <div mt-3 data-test-id="savings-badge">
        {{ t('tools.prompt-template-editor.savings', {
          charactersSaved: compression.charactersSaved,
          tokensSaved: compression.tokensSaved,
          beforeChars: compression.before.characters,
          afterChars: compression.after.characters,
          beforeTokens: compression.before.tokens,
          afterTokens: compression.after.tokens,
        }, compression.charactersSaved) }}
      </div>

      <div mb-3 mt-3>
        <c-button data-test-id="copy-compressed" @click="copyCompressed()">
          {{ t('tools.prompt-template-editor.copyCompressed') }}
        </c-button>
      </div>
      <TextareaCopyable :value="compression.compressed" language="markdown" />
    </c-card>
  </div>
</template>
