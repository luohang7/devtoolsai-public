import { Template } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.prompt-template-editor.title'),
  path: '/prompt-template-editor',
  description: translate('tools.prompt-template-editor.description'),
  keywords: ['prompt', 'template', 'llm', 'compress', 'variables', 'ai'],
  component: () => import('./prompt-template-editor.vue'),
  icon: Template,
  createdAt: new Date('2026-12-20'),
});
