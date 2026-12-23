<script setup lang="ts">
import { SAMPLE_ANTHROPIC_STREAM, SAMPLE_GENERIC_SSE, SAMPLE_OPENAI_STREAM } from './sse-stream-parser.models';
import { reconstructStream } from './sse-stream-parser.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';
import { useCopy } from '@/composable/copy';

const { t } = useI18n();
const input = ref(SAMPLE_OPENAI_STREAM);
const view = ref<'reconstructed' | 'events'>('reconstructed');
const filter = ref('');

const result = computed(() => reconstructStream(input.value));
const reconstructed = computed(() => {
  const parsed = result.value;
  const parts = [
    `${t('tools.sse-stream-parser.protocol')}: ${parsed.protocol}`,
    `${t('tools.sse-stream-parser.done')}: ${parsed.done ? t('tools.sse-stream-parser.yes') : t('tools.sse-stream-parser.no')}`,
    `${t('tools.sse-stream-parser.frames')}: ${parsed.stats.frames}`,
    '',
    t('tools.sse-stream-parser.assistantText'),
    parsed.text || t('tools.sse-stream-parser.emptyText'),
  ];
  if (parsed.reasoning) {
    parts.push('', t('tools.sse-stream-parser.reasoning'), parsed.reasoning);
  }
  if (parsed.toolCalls.length > 0) {
    parts.push('', t('tools.sse-stream-parser.toolCalls'));
    for (const call of parsed.toolCalls) {
      parts.push(`- ${call.name || t('tools.sse-stream-parser.unnamed')} [${call.id}]`);
      parts.push(typeof call.parsedArguments === 'string' ? call.arguments : JSON.stringify(call.parsedArguments, null, 2));
    }
  }
  if (parsed.usage) {
    parts.push('', t('tools.sse-stream-parser.usage'), JSON.stringify(parsed.usage, null, 2));
  }
  return parts.join('\n');
});
const eventsJson = computed(() => JSON.stringify(result.value.frames, null, 2));
const filteredFrames = computed(() => {
  const needle = filter.value.trim().toLowerCase();
  if (!needle) {
    return result.value.frames;
  }
  return result.value.frames.filter(frame =>
    frame.event.toLowerCase().includes(needle)
    || frame.data.toLowerCase().includes(needle)
    || frame.id.toLowerCase().includes(needle),
  );
});

const { copy: copyReconstructed } = useCopy({ source: reconstructed, text: computed(() => t('tools.sse-stream-parser.copied')) });
const { copy: copyEvents } = useCopy({ source: eventsJson, text: computed(() => t('tools.sse-stream-parser.copied')) });
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="sample-openai" @click="input = SAMPLE_OPENAI_STREAM">
          {{ t('tools.sse-stream-parser.sampleOpenai') }}
        </c-button>
        <c-button data-test-id="sample-anthropic" @click="input = SAMPLE_ANTHROPIC_STREAM">
          {{ t('tools.sse-stream-parser.sampleAnthropic') }}
        </c-button>
        <c-button data-test-id="sample-generic" @click="input = SAMPLE_GENERIC_SSE">
          {{ t('tools.sse-stream-parser.sampleGeneric') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.sse-stream-parser.inputLabel')"
        :placeholder="t('tools.sse-stream-parser.inputPlaceholder')"
        multiline
        rows="12"
        raw-text
        monospace
        test-id="sse-input"
      />
    </c-card>

    <c-card mt-4>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="view-reconstructed" @click="view = 'reconstructed'">
          {{ t('tools.sse-stream-parser.viewReconstructed') }}
        </c-button>
        <c-button data-test-id="view-events" @click="view = 'events'">
          {{ t('tools.sse-stream-parser.viewEvents') }}
        </c-button>
        <c-button data-test-id="copy-reconstructed" @click="copyReconstructed()">
          {{ t('tools.sse-stream-parser.copyReconstructed') }}
        </c-button>
        <c-button data-test-id="copy-events" @click="copyEvents()">
          {{ t('tools.sse-stream-parser.copyEvents') }}
        </c-button>
      </div>

      <div v-if="view === 'reconstructed'" data-test-id="sse-reconstructed">
        <TextareaCopyable :value="reconstructed" language="txt" />
      </div>
      <div v-else data-test-id="sse-events">
        <c-input-text
          v-model:value="filter"
          :label="t('tools.sse-stream-parser.filterLabel')"
          :placeholder="t('tools.sse-stream-parser.filterPlaceholder')"
          mb-3
        />
        <div v-for="frame in filteredFrames" :key="frame.index" class="sse-frame">
          <strong>#{{ frame.index }} {{ frame.event }}</strong>
          <pre>{{ frame.data || t('tools.sse-stream-parser.emptyData') }}</pre>
        </div>
      </div>
    </c-card>
  </div>
</template>

<style scoped>
.sse-frame {
  margin-bottom: 12px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(148, 163, 184, 0.25);
}
.sse-frame pre {
  margin: 6px 0 0;
  white-space: pre-wrap;
  font-size: 12px;
}
</style>
