import { Link } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.utm-link-builder.title'),
  path: '/utm-link-builder',
  description: translate('tools.utm-link-builder.description'),
  keywords: ['utm', 'campaign', 'url', 'tracking', 'marketing', 'bulk', 'query'],
  component: () => import('./utm-link-builder.vue'),
  icon: Link,
  createdAt: new Date('2026-12-20'),
});
