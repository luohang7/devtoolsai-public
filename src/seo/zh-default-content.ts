import type { ToolSeoContent } from './types';
import { getRelatedTools, getToolByPath } from './catalog';
import { siteConfig } from '@/config/site';

const categoryLabels: Record<string, string> = {
  'AI & LLM': 'AI 与大模型',
  'Crypto': '加密',
  'Converter': '转换',
  'Web': 'Web 开发',
  'Images and videos': '图像与视频',
  'Development': '开发',
  'Network': '网络',
  'Math': '数学',
  'Measurement': '测量',
  'Text': '文本',
  'Data': '数据',
  'More Utilities': '更多实用小工具',
};

export function buildDefaultToolSeoZh(pathname: string, localizedName?: string, localizedDescription?: string): ToolSeoContent {
  const tool = getToolByPath(pathname);
  const name = localizedName || '开发者工具';
  const rawDescription = localizedDescription || `${name} 在浏览器中本地运行。`;
  const description = /[。！？]$/.test(rawDescription) ? rawDescription : `${rawDescription}。`;
  const category = categoryLabels[tool?.category ?? ''] ?? tool?.category ?? '开发';
  const relatedPaths = getRelatedTools(pathname).map(item => item.path);

  return {
    seoTitle: `${name} — 免费在线${category}工具`,
    metaDescription: `${description}在 ${siteConfig.name} 使用${name}，无需安装、无需注册，数据在浏览器本地处理。`,
    whatIsHeading: `${name}是什么？`,
    whatIs: [
      `${name}是 ${siteConfig.name} 提供的免费在线${category}工具。${description}它面向开发者、运维、学生和技术写作者，帮助你在不安装桌面软件、也不把数据发到远程接口的情况下得到可靠结果。`,
      '这个工具专注做好一件事，界面尽量贴近你已经在使用的输入和输出。你可以粘贴内容、调整选项，并在几秒内复制结果。由于计算发生在浏览器中，它适合日常调试、文档编写和故障排查。',
      `${siteConfig.name} 希望把这类工作流保持得足够快：打开页面、运行工具、继续写代码。同类别的相关工具列在下方，方便你从一种格式或诊断步骤切换到下一步，而不必在书签里来回寻找。`,
    ],
    howToHeading: `如何使用${name}`,
    howToSteps: [
      `打开${name}，粘贴、输入或上传该工具需要的内容。如果页面提供编码、格式或输出样式等选项，请选择与你的环境匹配的值。`,
      '查看即时结果。如果工具提示校验错误，请修正输入后重试。多数工具会随输入更新，便于快速迭代。',
      '复制或下载输出，粘贴到编辑器、终端、工单或文档中。如果还需要相邻转换，可以使用下方的相关工具继续处理。',
    ],
    faqs: [
      {
        question: `${name}可以免费使用吗？`,
        answer: `可以。${siteConfig.name} 将${name}作为免费的浏览器工具提供，运行时不需要注册账号。`,
      },
      {
        question: `${name}会上传我的数据吗？`,
        answer: '该工具按在浏览器中处理输入来设计。除非你信任当前设备和网络，否则不要把生产环境密钥粘贴到任何在线页面。',
      },
      {
        question: `可以在手机上使用${name}吗？`,
        answer: '可以。页面采用响应式布局，你可以在手机、平板或桌面浏览器中使用。',
      },
      {
        question: `如果${name}显示错误该怎么办？`,
        answer: '请确认输入符合预期格式，去掉隐藏字符，并先用更小的样例重试。如果问题仍然存在，请通过联系页提供工具名称和已脱敏的示例。',
      },
    ],
    relatedPaths,
  };
}
