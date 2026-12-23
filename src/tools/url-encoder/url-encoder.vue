<script setup lang="ts">
import { useCopy } from '@/composable/copy';
import { useValidation } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const { t } = useI18n();

const encodeInput = ref('Hello world :)');
const encodeOutput = computed(() => withDefaultOnError(() => encodeURIComponent(encodeInput.value), ''));

const encodedValidation = useValidation<string>({
  source: encodeInput,
  rules: computed(() => [
    {
      validator: value => isNotThrowing(() => encodeURIComponent(value)),
      message: t('tools.url-encoder.impossibleToParse'),
    },
  ]),
});

const { copy: copyEncoded } = useCopy({ source: encodeOutput, text: computed(() => t('tools.url-encoder.copiedEncoded')) });

const decodeInput = ref('Hello%20world%20%3A)');
const decodeOutput = computed(() => withDefaultOnError(() => decodeURIComponent(decodeInput.value), ''));

const decodeValidation = useValidation<string>({
  source: decodeInput,
  rules: computed(() => [
    {
      validator: value => isNotThrowing(() => decodeURIComponent(value)),
      message: t('tools.url-encoder.impossibleToParse'),
    },
  ]),
});

const { copy: copyDecoded } = useCopy({ source: decodeOutput, text: computed(() => t('tools.url-encoder.copiedDecoded')) });
</script>

<template>
  <c-card :title="t('tools.url-encoder.encode')">
    <c-input-text
      v-model:value="encodeInput"
      :label="t('tools.url-encoder.yourString')"
      :validation="encodedValidation"
      multiline
      autosize
      :placeholder="t('tools.url-encoder.encodePlaceholder')"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="t('tools.url-encoder.encodedLabel')"
      :value="encodeOutput"
      multiline
      autosize
      readonly
      :placeholder="t('tools.url-encoder.encodedPlaceholder')"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyEncoded()">
        {{ t('common.copy') }}
      </c-button>
    </div>
  </c-card>
  <c-card :title="t('tools.url-encoder.decode')">
    <c-input-text
      v-model:value="decodeInput"
      :label="t('tools.url-encoder.encodedString')"
      :validation="decodeValidation"
      multiline
      autosize
      :placeholder="t('tools.url-encoder.decodePlaceholder')"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="t('tools.url-encoder.decodedLabel')"
      :value="decodeOutput"
      multiline
      autosize
      readonly
      :placeholder="t('tools.url-encoder.decodedPlaceholder')"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyDecoded()">
        {{ t('common.copy') }}
      </c-button>
    </div>
  </c-card>
</template>
