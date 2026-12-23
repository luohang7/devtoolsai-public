import { Vector } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.svg-optimizer-converter.title'),
  path: '/svg-optimizer-converter',
  description: translate('tools.svg-optimizer-converter.description'),
  keywords: ['svg', 'optimize', 'jsx', 'tsx', 'data', 'uri', 'react', 'minify'],
  component: () => import('./svg-optimizer-converter.vue'),
  icon: Vector,
  createdAt: new Date('2026-12-20'),
});
