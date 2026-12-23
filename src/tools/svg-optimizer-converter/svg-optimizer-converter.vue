<script setup lang="ts">
import DOMPurify from 'dompurify';
import type { SvgOutputMode, SvgPreviewBackground } from './svg-optimizer-converter.models';
import { DEFAULT_OPTIMIZE_OPTIONS, SAMPLE_SVG } from './svg-optimizer-converter.models';
import { formatBytes, optimizeSvg, svgToDataUri, svgToJsx } from './svg-optimizer-converter.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(SAMPLE_SVG);
const outputMode = ref<SvgOutputMode>('optimized');
const previewBackground = ref<SvgPreviewBackground>('checkerboard');
const typescript = ref(true);
const componentName = ref('CheckIcon');
const options = reactive({ ...DEFAULT_OPTIMIZE_OPTIONS });

const result = computed(() => optimizeSvg(input.value, options));
const previewSvg = computed(() => DOMPurify.sanitize(result.value.optimized || input.value, { USE_PROFILES: { svg: true, svgFilters: true } }));
const jsxOutput = computed(() => svgToJsx(result.value.optimized || input.value, {
  typescript: typescript.value,
  componentName: componentName.value,
}));
const dataUri = computed(() => svgToDataUri(result.value.optimized || input.value));

const output = computed(() => {
  if (result.value.error) {
    return '';
  }
  if (outputMode.value === 'jsx') {
    return jsxOutput.value;
  }
  if (outputMode.value === 'data-uri') {
    return [
      dataUri.value.urlEncoded,
      '',
      dataUri.value.base64,
      '',
      dataUri.value.cssBackground,
    ].join('\n');
  }
  return result.value.optimized;
});

const previewStyle = computed(() => {
  if (previewBackground.value === 'dark') {
    return { background: '#111827' };
  }
  if (previewBackground.value === 'light') {
    return { background: '#ffffff' };
  }
  return {
    backgroundColor: '#f3f4f6',
    backgroundImage: 'linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)',
    backgroundSize: '16px 16px',
    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
  };
});

const outputOptions = computed(() => [
  { label: t('tools.svg-optimizer-converter.optimizedSvg'), value: 'optimized' },
  { label: t('tools.svg-optimizer-converter.reactJsx'), value: 'jsx' },
  { label: t('tools.svg-optimizer-converter.dataUri'), value: 'data-uri' },
]);

const errorText = computed(() => {
  const error = result.value.error;
  if (!error) {
    return '';
  }
  if (error === 'Invalid SVG markup.') {
    return t('tools.svg-optimizer-converter.invalidSvg');
  }
  if (error === 'Root element must be <svg>.') {
    return t('tools.svg-optimizer-converter.rootMustBeSvg');
  }
  return error;
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3>
        <c-button data-test-id="sample-svg" @click="input = SAMPLE_SVG">
          {{ t('tools.svg-optimizer-converter.loadSample') }}
        </c-button>
      </div>
      <c-input-text
        v-model:value="input"
        :label="t('tools.svg-optimizer-converter.inputLabel')"
        :placeholder="t('tools.svg-optimizer-converter.inputPlaceholder')"
        multiline
        rows="10"
        raw-text
        monospace
        test-id="svg-input"
      />
      <c-alert v-if="result.error" mt-3 data-test-id="svg-error">
        {{ errorText }}
      </c-alert>
    </c-card>

    <c-card mt-4 :title="t('tools.svg-optimizer-converter.optionsTitle')">
      <n-space>
        <n-checkbox v-model:checked="options.stripComments">
          {{ t('tools.svg-optimizer-converter.stripComments') }}
        </n-checkbox>
        <n-checkbox v-model:checked="options.stripXmlDeclaration">
          {{ t('tools.svg-optimizer-converter.stripXmlDeclaration') }}
        </n-checkbox>
        <n-checkbox v-model:checked="options.stripMetadata">
          {{ t('tools.svg-optimizer-converter.stripMetadata') }}
        </n-checkbox>
        <n-checkbox v-model:checked="options.stripEditorAttributes">
          {{ t('tools.svg-optimizer-converter.stripEditorAttributes') }}
        </n-checkbox>
        <n-checkbox v-model:checked="options.collapseWhitespace">
          {{ t('tools.svg-optimizer-converter.collapseWhitespace') }}
        </n-checkbox>
        <n-checkbox v-model:checked="options.convertSizeToViewBox">
          {{ t('tools.svg-optimizer-converter.convertSizeToViewBox') }}
        </n-checkbox>
      </n-space>
    </c-card>

    <c-card mt-4 :title="t('tools.svg-optimizer-converter.previewTitle')">
      <n-space mb-3>
        <c-button size="small" @click="previewBackground = 'light'">
          {{ t('tools.svg-optimizer-converter.light') }}
        </c-button>
        <c-button size="small" @click="previewBackground = 'dark'">
          {{ t('tools.svg-optimizer-converter.dark') }}
        </c-button>
        <c-button size="small" @click="previewBackground = 'checkerboard'">
          {{ t('tools.svg-optimizer-converter.checkerboard') }}
        </c-button>
      </n-space>
      <div
        data-test-id="svg-preview"
        mx-auto
        h-160px
        w-160px
        flex
        items-center
        justify-center
        border
        rounded
        :style="previewStyle"
        v-html="previewSvg"
      />
      <div mt-3 data-test-id="svg-size">
        {{ t('tools.svg-optimizer-converter.sizeSummary', {
          original: formatBytes(result.originalBytes),
          optimized: formatBytes(result.optimizedBytes),
          percent: result.savedPercent.toFixed(1),
        }) }}
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.svg-optimizer-converter.outputTitle')">
      <c-select
        v-model:value="outputMode"
        :label="t('tools.svg-optimizer-converter.outputFormat')"
        mb-3
        :options="outputOptions"
      />
      <div v-if="outputMode === 'jsx'" mb-3 flex flex-wrap gap-3>
        <c-input-text v-model:value="componentName" :label="t('tools.svg-optimizer-converter.componentName')" />
        <n-checkbox v-model:checked="typescript">
          {{ t('tools.svg-optimizer-converter.typescriptProps') }}
        </n-checkbox>
      </div>
      <div data-test-id="svg-output">
        <TextareaCopyable :value="output" language="html" />
      </div>
    </c-card>
  </div>
</template>
