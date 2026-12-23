import { PlugConnected } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.mcp-config-validator.title'),
  path: '/mcp-config-validator',
  description: translate('tools.mcp-config-validator.description'),
  keywords: ['mcp', 'cursor', 'claude', 'config', 'validator', 'agent', 'model context protocol'],
  component: () => import('./mcp-config-validator.vue'),
  icon: PlugConnected,
  createdAt: new Date('2026-12-22'),
});
