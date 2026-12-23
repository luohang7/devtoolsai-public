import { Api } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.sse-stream-parser.title'),
  path: '/sse-stream-parser',
  description: translate('tools.sse-stream-parser.description'),
  keywords: ['sse', 'stream', 'openai', 'anthropic', 'parser', 'llm', 'server-sent events'],
  component: () => import('./sse-stream-parser.vue'),
  icon: Api,
  createdAt: new Date('2026-12-22'),
});
