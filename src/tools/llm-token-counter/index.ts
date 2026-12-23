import { Coin } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.llm-token-counter.title'),
  path: '/llm-token-counter',
  description: translate('tools.llm-token-counter.description'),
  keywords: ['llm', 'token', 'counter', 'cost', 'gpt', 'claude', 'gemini', 'deepseek', 'pricing'],
  component: () => import('./llm-token-counter.vue'),
  icon: Coin,
  createdAt: new Date('2026-12-20'),
});
