import { Code } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.llm-schema-generator.title'),
  path: '/llm-schema-generator',
  description: translate('tools.llm-schema-generator.description'),
  keywords: ['json schema', 'openai', 'anthropic', 'gemini', 'structured output', 'function calling', 'llm'],
  component: () => import('./llm-schema-generator.vue'),
  icon: Code,
  createdAt: new Date('2026-12-22'),
});
