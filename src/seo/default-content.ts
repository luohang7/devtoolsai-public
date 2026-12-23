import type { ToolSeoContent } from './types';
import { getRelatedTools, getToolByPath } from './catalog';
import { siteConfig } from '@/config/site';

export function buildDefaultToolSeo(pathname: string): ToolSeoContent {
  const tool = getToolByPath(pathname);
  const name = tool?.name ?? 'Developer tool';
  const description = tool?.description || `${name} runs privately in your browser.`;
  const category = tool?.category ?? 'Development';
  const keywords = tool?.keywords?.length ? tool.keywords.join(', ') : name.toLowerCase();
  const relatedPaths = getRelatedTools(pathname).map(item => item.path);

  return {
    seoTitle: `${name} — Free Online ${category} Tool`,
    metaDescription: `${description} Use the ${name} on ${siteConfig.name} with no install, no account, and client-side processing.`,
    whatIsHeading: `What is the ${name}?`,
    whatIs: [
      `${name} is a free online ${category.toLowerCase()} utility on ${siteConfig.name}. ${description} It is designed for developers, SREs, students, and technical writers who need a reliable result without installing desktop software or sending data to a remote API.`,
      'The tool focuses on a single job and keeps the interface close to the input and output you already work with. You can paste a value, adjust the available options, and copy the result in a few seconds. Because the work happens in the browser, it is suitable for day-to-day debugging, documentation, and incident response.',
      `People usually search for ${keywords} when they need a trustworthy converter, generator, or inspector. ${siteConfig.name} keeps that workflow fast: open the page, run the tool, and continue coding. Related utilities in the same category are linked below so you can move from one format or diagnostic step to the next without hunting through bookmarks.`,
    ],
    howToHeading: `How to use the ${name}`,
    howToSteps: [
      `Open the ${name} and paste, type, or upload the input the tool expects. If the page includes options such as encoding, formatting, or output style, choose the values that match your environment.`,
      'Review the live result. If the tool reports a validation error, correct the input and run it again. Most utilities update as you type, so you can iterate quickly.',
      'Copy or download the output and paste it into your editor, terminal, ticket, or documentation. If you need a neighboring conversion, use the related tools section to continue.',
    ],
    faqs: [
      {
        question: `Is the ${name} free to use?`,
        answer: `Yes. ${siteConfig.name} provides the ${name} as a free browser tool. You do not need an account to run it.`,
      },
      {
        question: `Does the ${name} upload my data?`,
        answer: 'The tool is built to process input in your browser. Avoid pasting production secrets into any online page unless you trust the environment you are using.',
      },
      {
        question: `Can I use the ${name} on mobile?`,
        answer: 'Yes. The layout is responsive, so you can run the tool on a phone, tablet, or desktop browser.',
      },
      {
        question: `What should I do if the ${name} shows an error?`,
        answer: 'Check that the input matches the expected format, remove hidden characters, and try a smaller sample. If the problem continues, contact us with the tool name and a redacted example.',
      },
    ],
    relatedPaths,
  };
}
