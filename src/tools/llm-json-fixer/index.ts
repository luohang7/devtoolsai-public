import { Braces } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.llm-json-fixer.title'),
  path: '/llm-json-fixer',
  description: translate('tools.llm-json-fixer.description'),
  keywords: ['json', 'llm', 'fixer', 'repair', 'formatter', 'gpt', 'claude', 'dirty json'],
  component: () => import('./llm-json-fixer.vue'),
  icon: Braces,
  createdAt: new Date('2026-12-22'),
});
