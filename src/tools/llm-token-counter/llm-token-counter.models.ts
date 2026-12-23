export interface LlmModelPricing {
  id: string
  provider: string
  name: string
  inputPerMillion: number
  outputPerMillion: number
  notes?: string
}

export interface TokenEstimate {
  characters: number
  charactersNoSpaces: number
  words: number
  lines: number
  tokens: number
  method: string
}

export interface CostBreakdown {
  model: LlmModelPricing
  inputTokens: number
  outputTokens: number
  inputCost: number
  outputCost: number
  totalCost: number
  costPerThousand: number
}

export const TOKEN_ESTIMATION_METHOD
  = 'Client-side heuristic: split on whitespace and punctuation, then estimate subword pieces with a 4-character rule similar to common GPT-style tokenizers. Counts are estimates, not official tokenizer output.';

export const PRICING_REFERENCE_DATE = '2026-12-23';

export const DEFAULT_MODELS: LlmModelPricing[] = [
  { id: 'gpt-6.3-astra', provider: 'OpenAI', name: 'GPT-6.3 Astra', inputPerMillion: 8.00, outputPerMillion: 40.00, notes: 'Standard rate up to 272K input tokens.' },
  { id: 'gpt-6.2-sol', provider: 'OpenAI', name: 'GPT-6.2 Sol', inputPerMillion: 2.00, outputPerMillion: 10.00, notes: 'Standard rate up to 272K input tokens.' },
  { id: 'gpt-6-luna', provider: 'OpenAI', name: 'GPT-6 Luna', inputPerMillion: 0.10, outputPerMillion: 0.50, notes: 'Standard rate up to 272K input tokens.' },
  { id: 'claude-opus-5-6', provider: 'Anthropic', name: 'Claude Opus 5.6', inputPerMillion: 4.00, outputPerMillion: 20.00 },
  { id: 'claude-sonnet-5-6', provider: 'Anthropic', name: 'Claude Sonnet 5.6', inputPerMillion: 2.00, outputPerMillion: 10.00 },
  { id: 'claude-haiku-5-5', provider: 'Anthropic', name: 'Claude Haiku 5.5', inputPerMillion: 0.10, outputPerMillion: 0.50, notes: 'Base rate for prompts ≤100K tokens.' },
  { id: 'gemini-4-carbon', provider: 'Google', name: 'Gemini Carbon', inputPerMillion: 4.00, outputPerMillion: 20.00 },
  { id: 'gemini-4-hydrogen', provider: 'Google', name: 'Gemini Hydrogen', inputPerMillion: 1.50, outputPerMillion: 7.50 },
  { id: 'deepseek-v4-pro', provider: 'DeepSeek', name: 'DeepSeek-V4-Pro', inputPerMillion: 1.32, outputPerMillion: 3.96, notes: 'Peak cache-miss rate (off-peak is 50% lower).' },
  { id: 'deepseek-flash', provider: 'DeepSeek', name: 'DeepSeek-V4.1-Flash', inputPerMillion: 0.30, outputPerMillion: 1.20, notes: 'Peak cache-miss rate (off-peak is 50% lower).' },
  { id: 'grok-4.7', provider: 'xAI', name: 'Grok 4.7', inputPerMillion: 2.00, outputPerMillion: 6.00, notes: 'Base rate for prompts <200K tokens.' },
];

export const SAMPLE_PROMPT = `You are a senior TypeScript engineer. Review the following function and suggest a safer rewrite.

Requirements:
- Keep the public API unchanged
- Explain any behavior change
- Return a short summary first, then the code

function parseIds(input) {
  return input.split(',').map(Number);
}`;
