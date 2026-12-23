<script setup lang="ts">
import type { BulkCampaignRow, UtmFields } from './utm-link-builder.models';
import { EMPTY_UTM_FIELDS, UTM_PRESETS } from './utm-link-builder.models';
import {
  buildBulkUtmLinks,
  buildUtmUrl,
  linksToCsv,
  parseUrlList,
  successfulUrls,
} from './utm-link-builder.service';
import { useCopy } from '@/composable/copy';

const { t } = useI18n();
const bulkMode = ref(false);
const slugifyValues = ref(true);
const singleUrl = ref('https://devtoolsai.dev/utm-link-builder');
const bulkUrls = ref('https://devtoolsai.dev/\nhttps://devtoolsai.dev/json-prettify');
const fields = reactive<UtmFields>({ ...EMPTY_UTM_FIELDS, source: 'newsletter', medium: 'email', campaign: 'weekly-digest' });
const campaignRows = ref<BulkCampaignRow[]>([
  { id: '1', source: 'newsletter', medium: 'email', campaign: 'weekly-digest', term: '', content: 'header-cta' },
  { id: '2', source: 'twitter', medium: 'social', campaign: 'launch', term: '', content: 'thread' },
]);

const singleResult = computed(() => buildUtmUrl({
  baseUrl: singleUrl.value,
  fields,
  slugifyValues: slugifyValues.value,
}));

const bulkResults = computed(() => buildBulkUtmLinks({
  baseUrls: parseUrlList(bulkUrls.value),
  campaigns: campaignRows.value,
  slugifyValues: slugifyValues.value,
}));

const allUrlsText = computed(() => successfulUrls(bulkMode.value ? bulkResults.value : [singleResult.value]).join('\n'));
const csvText = computed(() => linksToCsv(bulkMode.value ? bulkResults.value : [singleResult.value]));

const { copy: copyAll } = useCopy({ source: allUrlsText, text: computed(() => t('tools.utm-link-builder.copiedUrls')) });
const { copy: copyCsv } = useCopy({ source: csvText, text: computed(() => t('tools.utm-link-builder.copiedCsv')) });
const { copy: copyOne } = useCopy({ text: computed(() => t('tools.utm-link-builder.copiedUrl')) });

const presets = computed(() => UTM_PRESETS.map(preset => ({
  ...preset,
  label: t(`tools.utm-link-builder.presets.${preset.id}`),
})));

function translateError(error: string | null) {
  if (!error) {
    return '';
  }
  if (error === 'Enter a URL.') {
    return t('tools.utm-link-builder.enterUrl');
  }
  if (error === 'URL must start with http:// or https://.') {
    return t('tools.utm-link-builder.invalidProtocol');
  }
  if (error === 'Invalid URL.') {
    return t('tools.utm-link-builder.invalidUrl');
  }
  return error;
}

function applyPreset(id: string) {
  const preset = UTM_PRESETS.find(item => item.id === id);
  if (!preset) {
    return;
  }
  Object.assign(fields, preset.fields);
}

function addCampaignRow() {
  campaignRows.value.push({
    id: String(Date.now()),
    ...EMPTY_UTM_FIELDS,
  });
}

function removeCampaignRow(id: string) {
  campaignRows.value = campaignRows.value.filter(row => row.id !== id);
}
</script>

<template>
  <div>
    <c-card>
      <n-space mb-3>
        <n-checkbox v-model:checked="bulkMode" data-test-id="bulk-mode">
          {{ t('tools.utm-link-builder.bulkMode') }}
        </n-checkbox>
        <n-checkbox v-model:checked="slugifyValues">
          {{ t('tools.utm-link-builder.slugifyValues') }}
        </n-checkbox>
      </n-space>

      <div mb-3 flex flex-wrap gap-2>
        <c-button
          v-for="preset in presets"
          :key="preset.id"
          :data-test-id="`preset-${preset.id}`"
          @click="applyPreset(preset.id)"
        >
          {{ preset.label }}
        </c-button>
      </div>

      <c-input-text
        v-if="!bulkMode"
        v-model:value="singleUrl"
        :label="t('tools.utm-link-builder.baseUrl')"
        placeholder="https://example.com/landing"
        test-id="base-url"
      />
      <c-input-text
        v-else
        v-model:value="bulkUrls"
        :label="t('tools.utm-link-builder.baseUrls')"
        placeholder="https://example.com/a"
        multiline
        rows="5"
        raw-text
        test-id="bulk-urls"
      />
    </c-card>

    <c-card v-if="!bulkMode" mt-4 :title="t('tools.utm-link-builder.parameters')">
      <div flex flex-wrap gap-3>
        <c-input-text v-model:value="fields.source" label="utm_source" test-id="utm-source" />
        <c-input-text v-model:value="fields.medium" label="utm_medium" test-id="utm-medium" />
        <c-input-text v-model:value="fields.campaign" label="utm_campaign" test-id="utm-campaign" />
        <c-input-text v-model:value="fields.term" label="utm_term" />
        <c-input-text v-model:value="fields.content" label="utm_content" />
      </div>
    </c-card>

    <c-card v-else mt-4 :title="t('tools.utm-link-builder.campaignRows')">
      <div v-for="row in campaignRows" :key="row.id" mb-4>
        <div flex flex-wrap gap-2>
          <c-input-text v-model:value="row.source" label="utm_source" />
          <c-input-text v-model:value="row.medium" label="utm_medium" />
          <c-input-text v-model:value="row.campaign" label="utm_campaign" />
          <c-input-text v-model:value="row.term" label="utm_term" />
          <c-input-text v-model:value="row.content" label="utm_content" />
        </div>
        <c-button mt-2 size="small" @click="removeCampaignRow(row.id)">
          {{ t('tools.utm-link-builder.removeRow') }}
        </c-button>
      </div>
      <c-button data-test-id="add-campaign-row" @click="addCampaignRow">
        {{ t('tools.utm-link-builder.addRow') }}
      </c-button>
    </c-card>

    <c-card mt-4 :title="t('tools.utm-link-builder.generatedUrls')">
      <c-alert v-if="!bulkMode && singleResult.error">
        {{ translateError(singleResult.error) }}
      </c-alert>
      <div v-if="!bulkMode">
        <c-input-text :value="singleResult.url" readonly :label="t('tools.utm-link-builder.taggedUrl')" test-id="generated-url" />
        <c-button mt-2 :disabled="!singleResult.url" @click="copyOne(singleResult.url)">
          {{ t('tools.utm-link-builder.copyUrl') }}
        </c-button>
      </div>
      <div v-else>
        <div v-for="(link, index) in bulkResults" :key="`${link.baseUrl}-${index}`" mb-3>
          <c-alert v-if="link.error">
            {{ link.baseUrl }}: {{ translateError(link.error) }}
          </c-alert>
          <template v-else>
            <c-input-text :value="link.url" readonly />
            <c-button mt-1 size="small" @click="copyOne(link.url)">
              {{ t('common.copy') }}
            </c-button>
          </template>
        </div>
      </div>

      <div mt-4 flex flex-wrap gap-2>
        <c-button data-test-id="copy-all" :disabled="allUrlsText.length === 0" @click="copyAll()">
          {{ t('tools.utm-link-builder.copyAll') }}
        </c-button>
        <c-button data-test-id="export-csv" @click="copyCsv()">
          {{ t('tools.utm-link-builder.exportCsv') }}
        </c-button>
      </div>
    </c-card>
  </div>
</template>
