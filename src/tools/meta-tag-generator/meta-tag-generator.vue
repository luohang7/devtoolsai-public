<script setup lang="ts">
import { generateMeta } from '@it-tools/oggen';
import _ from 'lodash';
import type { SelectGroupOption, SelectOption } from 'naive-ui';
import { image, ogSchemas, twitter, website } from './og-schemas';
import type { OGSchemaType, OGSchemaTypeElementSelect } from './OGSchemaType.type';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const { t } = useI18n();

// Since type guards do not work in template

const metadata = ref<{ type: string; [k: string]: any }>({
  'type': 'website',
  'twitter:card': 'summary_large_image',
});

watch(
  () => ref(metadata.value.type),
  (_ignored, prevSection) => {
    const section = ogSchemas[prevSection.value];

    if (!section) {
      return;
    }

    section.elements.forEach(({ key }) => {
      metadata.value[key] = '';
    });
  },
);

const sectionKeys: Record<string, string> = {
  'General information': 'generalInformation',
  'Image': 'image',
  'Twitter': 'twitter',
  'Article': 'article',
  'Book': 'book',
  'Album details': 'albumDetails',
  'Playlist details': 'playlistDetails',
  'Radio station details': 'radioStationDetails',
  'Song details': 'songDetails',
  'Profile': 'profile',
  'Video episode details': 'videoEpisodeDetails',
  'Movie details': 'movieDetails',
  'Other video details': 'otherVideoDetails',
  'TV show details': 'tvShowDetails',
};

const optionKeys: Record<string, string> = {
  'website': 'website',
  'article': 'article',
  'book': 'book',
  'profile': 'profile',
  'music.song': 'musicSong',
  'music.album': 'musicAlbum',
  'music.playlist': 'musicPlaylist',
  'music.radio_station': 'musicRadioStation',
  'video.movie': 'videoMovie',
  'video.episode': 'videoEpisode',
  'video.tv_show': 'videoTvShow',
  'video.other': 'videoOther',
  'summary': 'summary',
  'summary_large_image': 'summaryLargeImage',
  'app': 'application',
  'player': 'player',
};

function toCamel(key: string) {
  return key.replace(/[:._-](.)/g, (_, char: string) => char.toUpperCase()).replace(/[:._-]/g, '');
}

function translateSelectOptions(options: Array<SelectOption | SelectGroupOption>) {
  return options.map((option) => {
    if (option.type === 'group') {
      const groupKey = String(option.key ?? option.label).toLowerCase();
      return {
        ...option,
        label: t(`tools.og-meta-generator.optionGroups.${groupKey}`),
        children: ((option.children ?? []) as SelectOption[]).map(child => ({
          ...child,
          label: t(`tools.og-meta-generator.options.${optionKeys[String(child.value)] ?? toCamel(String(child.value))}`),
        })),
      };
    }

    return {
      ...option,
      label: t(`tools.og-meta-generator.options.${optionKeys[String(option.value)] ?? toCamel(String(option.value))}`),
    };
  });
}

function translateSection(section: OGSchemaType): OGSchemaType {
  return {
    ...section,
    name: t(`tools.og-meta-generator.sections.${sectionKeys[section.name] ?? toCamel(section.name)}`),
    elements: section.elements.map((element) => {
      const fieldKey = toCamel(element.key);
      const translated = {
        ...element,
        label: t(`tools.og-meta-generator.fields.${fieldKey}.label`),
        placeholder: t(`tools.og-meta-generator.fields.${fieldKey}.placeholder`),
      };

      if (element.type === 'select') {
        return {
          ...translated,
          options: translateSelectOptions(element.options),
        };
      }

      return translated;
    }),
  };
}

const sections = computed(() => {
  const secs: OGSchemaType[] = [website, image, twitter];
  const additionalSchema = ogSchemas[metadata.value.type];

  if (additionalSchema) {
    secs.push(additionalSchema);
  }

  return secs.map(translateSection);
});

const metaTags = computed(() => {
  const twitterMeta = _.chain(metadata.value)
    .pickBy((_value, k) => k.startsWith('twitter:'))
    .mapKeys((_value, k) => k.replace(/^twitter:/, ''))
    .value();

  const otherMeta = _.pickBy(metadata.value, (_value, k) => !k.startsWith('twitter:'));

  return generateMeta({ ...otherMeta, twitter: twitterMeta }, { generateTwitterCompatibleMeta: true });
});
</script>

<template>
  <div>
    <div v-for="{ name, elements } of sections" :key="name" style="margin-bottom: 15px">
      <div mb-5px>
        {{ name }}
      </div>

      <n-input-group v-for="{ key, type, label, placeholder, ...element } of elements" :key="key">
        <n-input-group-label style="flex: 0 0 110px">
          {{ label }}
        </n-input-group-label>

        <c-input-text v-if="type === 'input'" v-model:value="metadata[key]" :placeholder="placeholder" clearable />
        <n-dynamic-input
          v-else-if="type === 'input-multiple'"
          v-model:value="metadata[key]"
          :min="1"
          :placeholder="placeholder"
          :default-value="['']"
          :show-sort-button="true"
        />

        <c-select
          v-else-if="type === 'select'"
          v-model:value="metadata[key]"
          w-full
          :placeholder="placeholder"
          :options="(element as OGSchemaTypeElementSelect).options"
        />
      </n-input-group>
    </div>
  </div>
  <div>
    <n-form-item :label="t('tools.og-meta-generator.yourMetaTags')">
      <TextareaCopyable :value="metaTags" language="html" />
    </n-form-item>
  </div>
</template>

<style lang="less" scoped>
.n-input-group {
  margin-bottom: 5px;
}

::v-deep(.n-form-item-blank) {
  min-height: 0 !important;
}
::v-deep(.n-dynamic-input-item) {
  margin-bottom: 5px;
}
</style>
