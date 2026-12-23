<script setup lang="ts">
import type { McpServerDraft } from './mcp-config-validator.models';
import {
  TEMPLATE_CLAUDE_DESKTOP,
  TEMPLATE_CURSOR,
  TEMPLATE_REMOTE_HTTP,
  TEMPLATE_STDIO_UVX,
} from './mcp-config-validator.models';
import { mergeServerIntoConfig, validateMcpConfig } from './mcp-config-validator.service';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();
const input = ref(TEMPLATE_CURSOR);
const draft = reactive<McpServerDraft>({
  name: 'fetch',
  transport: 'stdio',
  command: 'uvx',
  args: 'mcp-server-fetch',
  url: 'https://mcp.example.com/mcp',
  env: '',
});
const builderError = ref('');

const result = computed(() => validateMcpConfig(input.value));

function formatConfig() {
  if (result.value.formatted) {
    input.value = result.value.formatted;
  }
}

function addServer() {
  const merged = mergeServerIntoConfig(input.value, draft);
  builderError.value = merged.error ? t('tools.mcp-config-validator.mergeError', { message: merged.error }) : '';
  if (!merged.error) {
    input.value = merged.output;
  }
}

function localizeIssue(path: string, message: string): string {
  if (message === 'Config is empty.') {
    return t('tools.mcp-config-validator.issueEmpty');
  }
  if (message === 'Top-level value must be an object.') {
    return t('tools.mcp-config-validator.issueTopObject');
  }
  if (message === 'Top-level mcpServers object is required.') {
    return t('tools.mcp-config-validator.issueMissingServers');
  }
  if (message.includes('must be an object of string values')) {
    return t('tools.mcp-config-validator.issueStringMap', { path });
  }
  if (message.includes('must be a string')) {
    return t('tools.mcp-config-validator.issueStringValue', { path });
  }
  if (message.includes('hardcoded secret')) {
    return t('tools.mcp-config-validator.issueSecret', { path });
  }
  if (message.includes('must be an object')) {
    return t('tools.mcp-config-validator.issueServerObject', { path });
  }
  if (message.includes('needs either command')) {
    return t('tools.mcp-config-validator.issueTransport', { path });
  }
  if (message.includes('command must be a non-empty string')) {
    return t('tools.mcp-config-validator.issueCommand', { path });
  }
  if (message.includes('args must be an array of strings')) {
    return t('tools.mcp-config-validator.issueArgs', { path });
  }
  if (message.includes('valid http or https URL')) {
    return t('tools.mcp-config-validator.issueUrl', { path });
  }
  return message;
}

const issueText = computed(() => {
  if (result.value.issues.length === 0) {
    return t('tools.mcp-config-validator.noIssues');
  }
  return result.value.issues.map((issue) => {
    const level = issue.level === 'error'
      ? t('tools.mcp-config-validator.levelError')
      : t('tools.mcp-config-validator.levelWarning');
    return `${level} ${issue.path}: ${localizeIssue(issue.path, issue.message)}`;
  }).join('\n');
});
</script>

<template>
  <div>
    <c-card>
      <div mb-3 flex flex-wrap gap-2>
        <c-button data-test-id="template-cursor" @click="input = TEMPLATE_CURSOR">
          {{ t('tools.mcp-config-validator.templateCursor') }}
        </c-button>
        <c-button data-test-id="template-claude" @click="input = TEMPLATE_CLAUDE_DESKTOP">
          {{ t('tools.mcp-config-validator.templateClaude') }}
        </c-button>
        <c-button data-test-id="template-uvx" @click="input = TEMPLATE_STDIO_UVX">
          {{ t('tools.mcp-config-validator.templateUvx') }}
        </c-button>
        <c-button data-test-id="template-http" @click="input = TEMPLATE_REMOTE_HTTP">
          {{ t('tools.mcp-config-validator.templateHttp') }}
        </c-button>
      </div>

      <c-input-text
        v-model:value="input"
        :label="t('tools.mcp-config-validator.inputLabel')"
        :placeholder="t('tools.mcp-config-validator.inputPlaceholder')"
        multiline
        rows="14"
        raw-text
        monospace
        test-id="mcp-input"
      />

      <div mt-3 flex flex-wrap gap-2>
        <c-button data-test-id="mcp-format" @click="formatConfig">
          {{ t('tools.mcp-config-validator.format') }}
        </c-button>
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.mcp-config-validator.resultTitle')">
      <div data-test-id="mcp-status">
        {{ result.ok ? t('tools.mcp-config-validator.valid') : t('tools.mcp-config-validator.invalid') }}
      </div>
      <pre data-test-id="mcp-issues" class="mcp-issues">{{ issueText }}</pre>
      <div mt-3 data-test-id="mcp-output">
        <TextareaCopyable :value="result.formatted || input" language="json" />
      </div>
    </c-card>

    <c-card mt-4 :title="t('tools.mcp-config-validator.builderTitle')">
      <c-input-text v-model:value="draft.name" :label="t('tools.mcp-config-validator.serverName')" mb-3 />
      <c-select
        v-model:value="draft.transport"
        :label="t('tools.mcp-config-validator.transport')"
        :options="[
          { label: t('tools.mcp-config-validator.transportStdio'), value: 'stdio' },
          { label: t('tools.mcp-config-validator.transportHttp'), value: 'http' },
        ]"
        mb-3
      />
      <template v-if="draft.transport === 'stdio'">
        <c-input-text v-model:value="draft.command" :label="t('tools.mcp-config-validator.command')" mb-3 />
        <c-input-text v-model:value="draft.args" :label="t('tools.mcp-config-validator.args')" mb-3 />
        <c-input-text v-model:value="draft.env" :label="t('tools.mcp-config-validator.env')" mb-3 />
      </template>
      <c-input-text v-else v-model:value="draft.url" :label="t('tools.mcp-config-validator.url')" mb-3 />
      <c-alert v-if="builderError" mb-3>
        {{ builderError }}
      </c-alert>
      <c-button data-test-id="mcp-add-server" @click="addServer">
        {{ t('tools.mcp-config-validator.addServer') }}
      </c-button>
    </c-card>
  </div>
</template>

<style scoped>
.mcp-issues {
  margin: 12px 0 0;
  max-width: 100%;
  overflow-x: auto;
  white-space: pre-wrap;
  font-size: 13px;
}
</style>
