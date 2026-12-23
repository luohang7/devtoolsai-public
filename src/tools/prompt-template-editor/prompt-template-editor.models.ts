export interface CompressOptions {
  collapseWhitespace: boolean
  trimTrailingSpaces: boolean
  collapseBlankLines: boolean
  normalizeMarkdown: boolean
  trimFillerPhrases: boolean
}

export interface PromptStats {
  characters: number
  tokens: number
}

export interface CompressionResult {
  compressed: string
  before: PromptStats
  after: PromptStats
  charactersSaved: number
  tokensSaved: number
}

export const SAMPLE_TEMPLATES = [
  {
    id: 'code-review',
    label: 'Code review',
    template: `You are a careful {{language}} reviewer.

Review the following {{artifact}} for {{goal}}.

Constraints:
- Keep the public API unchanged
- Call out security or correctness issues first

{{artifact}}:
{{code}}`,
  },
  {
    id: 'support-reply',
    label: 'Support reply',
    template: `Write a concise support reply for {{customer_name}}.

Issue:
{{issue}}

Tone: {{tone}}
Include next steps and a short apology if the delay is more than {{hours}} hours.`,
  },
  {
    id: 'seo-brief',
    label: 'SEO brief',
    template: `Create an SEO brief for the page "{{page_title}}".

Primary keyword: {{keyword}}
Audience: {{audience}}
Target length: {{word_count}} words

Return:
1. Search intent
2. Outline
3. FAQ ideas`,
  },
];
