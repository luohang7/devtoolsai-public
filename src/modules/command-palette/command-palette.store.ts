import { defineStore } from 'pinia';
import _ from 'lodash';
import type { PaletteOption } from './command-palette.types';
import { useToolStore } from '@/tools/tools.store';
import { useFuzzySearch } from '@/composable/fuzzySearch';
import { useStyleStore } from '@/stores/style.store';
import { siteConfig } from '@/config/site';
import { useLocalePath } from '@/composable/localePath';

import SunIcon from '~icons/mdi/white-balance-sunny';
import MailIcon from '~icons/mdi/email-outline';
import InfoIcon from '~icons/mdi/information-outline';
import DiceIcon from '~icons/mdi/dice-5';

export const useCommandPaletteStore = defineStore('command-palette', () => {
  const toolStore = useToolStore();
  const styleStore = useStyleStore();
  const router = useRouter();
  const { t } = useI18n();
  const { localizePath } = useLocalePath();
  const searchPrompt = ref('');

  const searchOptions = computed<PaletteOption[]>(() => {
    const toolsOptions = toolStore.tools.map(tool => ({
      ...tool,
      to: localizePath(tool.path),
      toolCategory: tool.category,
      category: t('search.toolsCategory'),
    }));

    return [
      ...toolsOptions,
      {
        name: t('search.randomTool'),
        description: t('search.randomToolDescription'),
        action: () => {
          const { path } = _.sample(toolStore.tools)!;
          router.push(localizePath(path));
        },
        icon: DiceIcon,
        category: t('search.toolsCategory'),
        keywords: ['random', 'tool', 'pick', 'choose', 'select', '随机'],
        closeOnSelect: true,
      },
      {
        name: t('search.toggleDarkMode'),
        description: t('search.toggleDarkModeDescription'),
        action: () => styleStore.toggleDark(),
        icon: SunIcon,
        category: t('search.actionsCategory'),
        keywords: ['dark', 'theme', 'toggle', 'mode', 'light', 'system', '深色'],
      },
      {
        name: t('footer.about'),
        description: t('search.aboutDescription', { name: siteConfig.name }),
        to: localizePath('/about'),
        category: t('search.pagesCategory'),
        keywords: ['about', 'learn', 'more', 'info', 'information', '关于'],
        icon: InfoIcon,
      },
      {
        name: t('footer.privacy'),
        description: t('search.privacyDescription'),
        to: localizePath('/privacy-policy'),
        category: t('search.pagesCategory'),
        keywords: ['privacy', 'policy', 'cookies', 'data', '隐私'],
        icon: InfoIcon,
      },
      {
        name: t('footer.terms'),
        description: t('search.termsDescription'),
        to: localizePath('/terms'),
        category: t('search.pagesCategory'),
        keywords: ['terms', 'legal', 'license', '条款'],
        icon: InfoIcon,
      },
      {
        name: t('footer.contact'),
        description: t('search.contactDescription', { email: siteConfig.contactEmail }),
        to: localizePath('/contact'),
        category: t('search.pagesCategory'),
        keywords: ['contact', 'email', 'support', 'help', '联系'],
        icon: MailIcon,
      },
    ];
  });

  const { searchResult } = useFuzzySearch({
    search: searchPrompt,
    data: searchOptions,
    options: {
      keys: [{ name: 'name', weight: 2 }, 'description', 'keywords', 'category'],
      threshold: 0.3,
    },
  });

  const filteredSearchResult = computed(() =>
    _.chain(searchResult.value).groupBy('category').mapValues(categoryOptions => _.take(categoryOptions, 5)).value());

  return {
    filteredSearchResult,
    searchPrompt,
  };
});
