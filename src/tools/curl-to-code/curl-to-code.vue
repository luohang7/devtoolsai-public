<script setup lang="ts">
import type { CurlTarget } from './curl-to-code.models';
import { SAMPLE_CURL_GET, SAMPLE_CURL_POST } from './curl-to-code.models';
import { convertCurl } from './curl-to-code.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(SAMPLE_CURL_GET);
const target = ref<CurlTarget>('fetch');

const result = computed(() => convertCurl(input.value, target.value));
const outputLanguage = computed(() => target.value === 'python' ? 'python' : 'javascript');
const targetOptions = computed(() => [
  { label: t('tools.curl-to-code.fetch'), value: 'fetch' },
  { label: 'Axios', value: 'axios' },
  { label: t('tools.curl-to-code.pythonRequests'), value: 'python' },
]);

const errorText = computed(() => {
  const error = result.value.error;
  if (!error) {
    return '';
  }
  if (error === 'No curl command found.') {
    return t('tools.curl-to-code.noCommand');
  }
  if (error === 'Could not find a URL in the curl command.') {
    return t('tools.curl-to-code.noUrl');
  }
  return error;
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-get" @click="input = SAMPLE_CURL_GET">
          {{ t('tools.curl-to-code.sampleGet') }}
        </c-button>
        <c-button data-test-id="sample-post" @click="input = SAMPLE_CURL_POST">
          {{ t('tools.curl-to-code.samplePost') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.curl-to-code.inputLabel')"
        :placeholder="t('tools.curl-to-code.inputPlaceholder')"
        multiline
        rows="10"
        raw-text
        monospace
        test-id="curl-input"
      />

      <c-alert v-if="result.error" mt-3 data-test-id="curl-error">
        {{ errorText }}
      </c-alert>
    </c-card>

    <c-card mt-4>
      <c-select
        v-model:value="target"
        :label="t('tools.curl-to-code.output')"
        mb-4
        :options="targetOptions"
      />
      <div data-test-id="curl-output">
        <TextareaCopyable :value="result.output" :language="outputLanguage" />
      </div>
    </c-card>
  </div>
</template>
